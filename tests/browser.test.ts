import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

import { existsSync, readdirSync } from "fs"

// Only real posts: empty folders left behind by branch switches aren't built.
const posts = readdirSync("blog", { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(`blog/${d.name}/index.md`))
  .map((d) => `/blog/${d.name}`)
const pages = ["/", "/blog", "/about", "/contact", ...posts]

for (const scheme of ["light", "dark"] as const) {
  test.describe(`${scheme} theme`, () => {
    test.use({ colorScheme: scheme })

    for (const path of pages) {
      test(`${path} has no serious accessibility violations`, async ({
        page,
      }) => {
        await page.goto(path)
        const { violations } = await new AxeBuilder({ page })
          .exclude("iframe")
          .analyze()
        const serious = violations.filter((v) =>
          ["serious", "critical"].includes(v.impact ?? ""),
        )
        expect(
          serious.map(
            (v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`,
          ),
        ).toEqual([])
      })
    }
  })
}

test("search tolerates regex characters and can be cleared", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  await page.goto("/blog")
  const search = page.getByRole("searchbox", { name: "Search posts" })

  await search.fill("c++ (")
  await expect(page.getByText("No posts match that.")).toBeVisible()
  await page.getByRole("button", { name: "Clear filters" }).click()
  await expect(search).toHaveValue("")

  await search.fill("playwright")
  await expect(page).toHaveURL(/\?q=playwright/)
  await expect(page.locator(".post-list > li").first()).toBeVisible()
  expect(errors).toEqual([])
})

test("a post's tag link narrows the list until Show all", async ({ page }) => {
  await page.goto("/blog/vanilla-playwright-pom-setup")
  await page
    .getByRole("list", { name: "Tags" })
    .getByRole("link", { name: "Test Architecture", exact: true })
    .click()
  await expect(page).toHaveURL(/tag=Test(%20|\+)Architecture/)

  const rows = page.locator(".post-list > li")
  const count = page.locator(".count")
  await expect(count).toContainText("tagged Test Architecture")
  const filtered = await rows.count()
  expect(filtered).toBeGreaterThan(0)

  await count.getByRole("button", { name: "Show all" }).click()
  await expect(page).not.toHaveURL(/tag=/)
  await expect(count).not.toContainText("tagged")
  expect(await rows.count()).toBeGreaterThan(filtered)
})

test("TL;DR toggle swaps the post body", async ({ page }) => {
  await page.goto("/blog/vanilla-playwright-pom-setup")
  const tldr = page.getByRole("button", { name: /TL;DR/ })
  await tldr.click()
  await expect(tldr).toHaveAttribute("aria-pressed", "true")
  await expect(page).toHaveURL(/tldr=true/)
  await page.getByRole("button", { name: "Full post" }).click()
  await expect(page).not.toHaveURL(/tldr=true/)
})

test("every post ends with a way to hire me", async ({ page }) => {
  await page.goto("/blog/cross-repo-playwright-ci")
  const cta = page.getByRole("complementary", {
    name: "Want this kind of rigor on your team?",
  })
  await expect(
    cta.getByRole("link", { name: "Book a 30-min call" }),
  ).toHaveAttribute("href", /calendly\.com/)
})

test("unknown pages render the 404 page", async ({ page }) => {
  const res = await page.goto("/this-does-not-exist")
  expect(res?.status()).toBe(404)
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "didn’t survive",
  )
  await expect(
    page.getByText("Expected a page. Received nothing to reproduce."),
  ).toBeVisible()
})

test.describe("mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } })

  for (const path of pages) {
    test(`${path} has no horizontal scroll`, async ({ page }) => {
      await page.goto(path)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      )
      expect(overflow).toBeLessThanOrEqual(0)
    })
  }

  test("diagram labels stay readable on phones", async ({ page }) => {
    await page.goto("/blog/the-feature-flag-nightmare")
    const sizes = await page.$$eval(".diagram svg", (svgs) =>
      svgs.map((svg) => {
        const vb = (svg as SVGSVGElement).viewBox.baseVal.width
        // Rendered size of an 11px (d-text-sm) label.
        return (svg.getBoundingClientRect().width / vb) * 11
      }),
    )
    expect(sizes.length).toBeGreaterThan(0)
    for (const px of sizes) expect(px).toBeGreaterThanOrEqual(8.5)
  })

  test("the home crash-test target can be tapped on a phone", async ({
    page,
  }) => {
    await page.goto("/")
    const target = page.getByRole("button", {
      name: "Register an impact on the crash-test target",
    })
    await expect(target).toBeVisible()
    const box = await target.boundingBox()
    expect(box).not.toBeNull()
    if (!box) return
    // The circle is cropped on the right, so hit the visible left-of-centre.
    const hit = { x: box.width * 0.3, y: box.height / 2 }
    await target.click({ position: hit })
    await expect(page.getByText("Impact registered.")).toBeVisible()
    await target.click({ position: hit })
    await expect(page.getByText("Still on the wall.")).toBeVisible()
  })

  test("the impact map is hidden on phones", async ({ page }) => {
    await page.goto("/blog")
    await expect(page.locator(".post-list > li").first()).toBeVisible()
    await expect(page.locator(".impact")).toBeHidden()
  })
})

test("a wrapped impact line stays clear of the booking buttons", async ({
  page,
}) => {
  await page.setViewportSize({ width: 300, height: 700 })
  await page.goto("/")
  const target = page.getByRole("button", {
    name: "Register an impact on the crash-test target",
  })
  await target.click({ position: { x: 40, y: 40 } })
  await target.click({ position: { x: 40, y: 40 } })
  await target.click({ position: { x: 40, y: 40 } })
  await expect(page.getByText("The dummy held. That’s the job.")).toBeVisible()

  const overlap = await page.evaluate(() => {
    const line = document.querySelector(".impact-line")?.getBoundingClientRect()
    const buttons = [...document.querySelectorAll(".hero .actions a")].map(
      (button) => button.getBoundingClientRect(),
    )
    if (!line) return true
    return buttons.some(
      (button) =>
        !(
          line.right <= button.left ||
          line.left >= button.right ||
          line.bottom <= button.top ||
          line.top >= button.bottom
        ),
    )
  })
  expect(overlap).toBe(false)
})

test("a caught beetle quip stays fully visible on a tablet", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 900 })
  await page.goto("/about")
  const bug = page.locator(".hud-bug-btn")
  const wanted = "You can catch it. You cannot delete it."
  for (let i = 0; i < 6; i += 1) {
    await bug.click()
    if ((await page.locator(".hud-msg").textContent()) === wanted) break
    await bug.click()
  }
  await expect(page.locator(".hud-msg")).toHaveText(wanted)
  const clipped = await page.locator(".hud-msg").evaluate((node) => {
    const el = node as HTMLElement
    return el.scrollWidth > el.clientWidth + 1
  })
  expect(clipped).toBe(false)
})

test.describe("smallest phone", () => {
  test.use({ viewport: { width: 320, height: 568 } })

  test("the header stays on one line inside the page padding", async ({
    page,
  }) => {
    await page.goto("/blog")
    const header = await page.locator(".site-header .bar").evaluate((bar) => {
      const link = bar
        .querySelector('a[href="/contact"]')
        ?.getBoundingClientRect()
      const toggle = bar.querySelector(".theme-switch")?.getBoundingClientRect()
      const contentRight =
        bar.getBoundingClientRect().right -
        parseFloat(getComputedStyle(bar).paddingRight)
      return {
        linkHeight: link?.height ?? 0,
        toggleWidth: toggle?.width ?? 0,
        overshoot: (toggle?.right ?? Infinity) - contentRight,
      }
    })

    expect(header.linkHeight).toBeLessThan(40)
    expect(header.toggleWidth).toBeGreaterThanOrEqual(24)
    expect(header.overshoot).toBeLessThanOrEqual(1)
  })
})

test("impact map labels stay on the canvas and never overlap", async ({
  page,
}) => {
  await page.goto("/blog")
  const svg = page.locator(".impact figure.map svg")
  await expect(svg).toBeVisible()
  expect(await svg.locator("a").count()).toBe(posts.length)

  // Rotated text: compare the real (oriented) boxes, not their bounding rects.
  const problems = await svg.evaluate((root: SVGSVGElement) => {
    interface P {
      x: number
      y: number
    }
    const size = root.viewBox.baseVal.width
    const quads = [...root.querySelectorAll("text")].map((t) => {
      const b = t.getBBox()
      const m =
        t.transform.baseVal.consolidate()?.matrix ?? root.createSVGMatrix()
      const corners = [
        [b.x, b.y],
        [b.x + b.width, b.y],
        [b.x + b.width, b.y + b.height],
        [b.x, b.y + b.height],
      ].map(([x, y]) => ({
        x: m.a * x + m.c * y + m.e,
        y: m.b * x + m.d * y + m.f,
      }))
      return { label: t.textContent ?? "", corners }
    })
    const axes = (q: P[]) =>
      q.map((p, i) => {
        const n = q[(i + 1) % q.length]
        return { x: -(n.y - p.y), y: n.x - p.x }
      })
    const overlap = (a: P[], b: P[]) =>
      [...axes(a), ...axes(b)].every((ax) => {
        const pa = a.map((p) => p.x * ax.x + p.y * ax.y)
        const pb = b.map((p) => p.x * ax.x + p.y * ax.y)
        return (
          Math.max(...pa) > Math.min(...pb) + 0.5 &&
          Math.max(...pb) > Math.min(...pa) + 0.5
        )
      })
    const found: string[] = []
    quads.forEach((q, i) => {
      if (q.corners.some((p) => p.x < 0 || p.y < 0 || p.x > size || p.y > size))
        found.push(`off canvas: ${q.label}`)
      for (const other of quads.slice(i + 1)) {
        if (overlap(q.corners, other.corners))
          found.push(`${q.label} overlaps ${other.label}`)
      }
    })
    return found
  })
  expect(problems).toEqual([])
})

test("post headers lead with the title and a plain byline", async ({
  page,
}) => {
  for (const path of posts) {
    await page.goto(path)
    const head = page.locator(".post-head")
    await expect(head.locator("h1"), path).toHaveCount(1)
    await expect(head.locator(".byline"), path).toContainText(/\d+ min read/)
    // the generated stats strip and gauge no longer sit in the header
    await expect(page.locator(".crash-report, svg.gauge"), path).toHaveCount(0)
  }
})

test("every post row carries a sigil", async ({ page }) => {
  for (const path of ["/", "/blog"]) {
    await page.goto(path)
    const rows = page.locator(".post-list > li")
    const total = await rows.count()
    expect(total, path).toBeGreaterThan(0)
    await expect(rows.locator(".sigil svg")).toHaveCount(total)
  }
})

test("home crash-test target registers an impact", async ({ page }) => {
  await page.goto("/")
  const target = page.getByRole("button", {
    name: "Register an impact on the crash-test target",
  })
  await expect(target).toBeVisible()
  const hero = page.locator(".hero-wall")
  const before = await hero.boundingBox()
  await target.click()
  await expect(page.getByText("Impact registered.")).toBeVisible()
  const after = await hero.boundingBox()
  expect(before).not.toBeNull()
  expect(after).not.toBeNull()
  if (before && after) expect(after.height).toBe(before.height)
  await target.click()
  await expect(page.getByText("Still on the wall.")).toBeVisible()
  await target.click()
  await expect(page.getByText("The dummy held. That’s the job.")).toBeVisible()
})

test("about page Why button walks through the questions", async ({ page }) => {
  await page.goto("/about")
  const why = page.getByRole("button", { name: "Why?", exact: true })
  await why.click()
  await expect(
    page.getByText("Why did the retry create a second charge?"),
  ).toBeVisible()
  await expect(page.getByRole("button", { name: "Why?" })).toBeVisible()

  for (let i = 0; i < 7; i += 1) {
    await page.getByRole("button", { name: /Why/ }).click()
  }

  const because = page.getByRole("button", { name: "Because." })
  await expect(because).toBeDisabled()
  await expect(
    page.getByText("Asking now is cheaper than finding it in production."),
  ).toBeVisible()
  await expect(
    page.getByText("Why ask this before the ticket is estimated?"),
  ).toBeVisible()
})

test("about page chaos mode, bug catch, and comments work", async ({
  page,
}) => {
  await page.goto("/about")
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
  await expect(page.getByText("Crashnaut Ltd").first()).toBeVisible()
  await expect(page.getByText("BairesDev").first()).toBeVisible()

  await page.getByRole("button", { name: "Break the suite" }).click()
  const fixBtn = page.getByRole("button", { name: "Fix the suite" })
  await expect(fixBtn).toHaveAttribute("aria-pressed", "true")
  await expect(page.locator(".terminal.chaos")).toBeVisible()

  await fixBtn.click()
  await expect(page.locator(".terminal.chaos")).toHaveCount(0)

  const bugBtn = page.locator(".hud-bug-btn")
  await bugBtn.click()
  await expect(bugBtn).toContainText("Bug caught")
  await expect(page.locator(".hud-msg")).toHaveText(
    "Works in CI. Still walking.",
  )

  await expect(page.getByRole("region", { name: "Comments" })).toBeVisible()
})
