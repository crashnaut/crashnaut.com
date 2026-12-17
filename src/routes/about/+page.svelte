<script lang="ts">
  import { onMount } from "svelte"
  import Seo from "#lib/Seo.svelte"
  import Comments from "#lib/Comments.svelte"
  import Mark from "#lib/brand/Mark.svelte"
  import WhyAsk from "#lib/WhyAsk.svelte"
  import { personJsonLd, site } from "#lib/seo.ts"

  type StepState = "pass" | "warn" | "fail"

  interface CareerEntry {
    id: string
    period: string
    company: string
    role: string
    location: string
    specFile: string
    initialStatus: "warn" | "pass"
    finalStatus: "pass"
    chaosStatus: "warn" | "fail"
    logLine: string
    chaosLine: string
    summary: string
    highlights: string[]
    stack: string[]
  }

  interface ProjectEntry {
    id: string
    period: string
    name: string
    kind: string
    specFile: string
    summary: string
    stack: string[]
    href?: string
    hrefLabel?: string
  }

  const career: CareerEntry[] = [
    {
      id: "bairesdev",
      period: "Oct 2020 – Oct 2023",
      company: "BairesDev",
      role: "Software Engineer in Test / SDET",
      location: "Remote",
      specFile: "bairesdev.spec.ts",
      initialStatus: "warn",
      finalStatus: "pass",
      chaosStatus: "fail",
      logLine:
        "migrated Cypress -> Playwright, tested Healthcare AI, IoT parking & LLMs",
      chaosLine:
        "AssertionError: parking meter firmware rebooted mid-assertion",
      summary:
        "Built test automation frameworks and UI regression suites for US-based clients across healthcare AI, embedded IoT hardware, and language models. Switched early from Cypress to Playwright with TypeScript.",
      highlights: [
        "K Health (~2.2 years): Playwright + TypeScript end-to-end automation and manual functional testing on a machine-learning healthcare platform.",
        "T2 Systems: Python and pytest automation for parking machine telemetry, firmware updates, and remote fee-structure configs.",
        "AI benchmarking: Locust load tests for LLM latency and Jupyter notebooks with Hugging Face models to compare outputs.",
      ],
      stack: [
        "Playwright",
        "TypeScript",
        "Cypress",
        "Python",
        "pytest",
        "Locust",
        "Jupyter",
      ],
    },
    {
      id: "eurochem",
      period: "Mar 2019 – Oct 2020",
      company: "EuroChem",
      role: "Project Manager & Test Lead",
      location: "Goiânia, Brazil",
      specFile: "eurochem.spec.ts",
      initialStatus: "warn",
      finalStatus: "pass",
      chaosStatus: "warn",
      logLine: "manual UAT bottleneck found -> deployed Python + pytest suite",
      chaosLine: "FlakyTestError: UAT spreadsheet has 47 conflicting tabs",
      summary:
        "Introduced automated testing and Scrum delivery habits in Goiânia, cutting down manual regression cycles on critical internal applications.",
      highlights: [
        "Set up and managed automation frameworks with Python, Selenium, and pytest.",
        "Simplified UAT sign-off loops and ran Scrum ceremonies to keep releases predictable.",
      ],
      stack: ["Python", "Selenium", "pytest", "Scrum", "UAT"],
    },
    {
      id: "ipsotek",
      period: "Mar 2016 – Dec 2018",
      company: "Ipsotek",
      role: "QA Automation Engineer",
      location: "London, UK",
      specFile: "ipsotek.spec.ts",
      initialStatus: "pass",
      finalStatus: "pass",
      chaosStatus: "fail",
      logLine: "verified CCTV video analytics pipelines against PostgreSQL",
      chaosLine:
        "DataIntegrityError: camera #12 counted one pigeon as three vehicles",
      summary:
        "Tested real-time CCTV video analytics software in London, combining browser automation with database checks.",
      highlights: [
        "Automated front-end regression checks in Python and Selenium to catch UI breaks early.",
        "Wrote PostgreSQL verification queries to confirm analytics events matched what the cameras saw.",
      ],
      stack: ["Python", "Selenium", "PostgreSQL", "Video Analytics"],
    },
    {
      id: "expro",
      period: "Jan 2014 – Mar 2016",
      company: "Expro North Sea",
      role: "Research Engineer",
      location: "Ringwood, UK",
      specFile: "expro-sensors.spec.ts",
      initialStatus: "warn",
      finalStatus: "pass",
      chaosStatus: "warn",
      logLine: "sensor data cleaning cut from 48h -> 3h with automated scripts",
      chaosLine: "TimeoutError: finite-element mesh exceeded 48h budget",
      summary:
        "Simulated electromagnetic signals in downhole oil-well monitoring sensors before moving back into software full time.",
      highlights: [
        "Built finite-element models in MATLAB and COMSOL Multiphysics (certified in Advanced FEM Multiphysics, 2016).",
        "Automated the data-cleaning pipeline, cutting average modeling turnaround from two days to three hours.",
      ],
      stack: ["MATLAB", "COMSOL", "Electromagnetics", "Data Automation"],
    },
    {
      id: "fdm",
      period: "Feb 2012 – Jan 2014",
      company: "FDM Group",
      role: "QA Consultant",
      location: "London, UK",
      specFile: "fdm-group.spec.ts",
      initialStatus: "pass",
      finalStatus: "pass",
      chaosStatus: "fail",
      logLine:
        "regression suites shipped for Barclays, Estée Lauder & Burberry",
      chaosLine:
        "JenkinsError: build agent ran out of disk space on Friday 16:59",
      summary:
        "First software testing role out of university, placed on enterprise QA teams across banking and retail in London.",
      highlights: [
        "Automated regression test cases in Python and Selenium for Barclays, Estée Lauder, and Burberry.",
        "Tested APIs with Postman and wired automated Jasmine runs into Jenkins.",
      ],
      stack: ["Python", "Selenium", "Postman", "Jasmine", "Jenkins"],
    },
    {
      id: "dcu",
      period: "Oct 2008 – Oct 2012",
      company: "Dublin City University",
      role: "B.Sc. Physics with Astronomy (2.1 Hons)",
      location: "Dublin, Ireland",
      specFile: "physics-origin.spec.ts",
      initialStatus: "pass",
      finalStatus: "pass",
      chaosStatus: "warn",
      logLine: "final-year thesis on magnetic bearings + ISTQB Foundation",
      chaosLine:
        "EarnshawWarning: static magnets refuse to levitate without feedback",
      summary:
        "Trained to define a system, measure it, report what broke, and never hide a bad run. Finished with a final-year report on magnetic bearings and ISTQB Foundation certification in November 2012.",
      highlights: [
        "Final-year thesis modeled rotor dynamics and magnetic bearing stability.",
        "Picked up the experimental habit that still drives how I write tests today.",
      ],
      stack: ["Physics", "Astronomy", "Magnetic Bearings", "ISTQB"],
    },
  ]

  const projects: ProjectEntry[] = [
    {
      id: "sir-trading",
      period: "2021–2022, 2024",
      name: "SIR Trading",
      kind: "DeFi protocol",
      specFile: "sir-periphery.spec.ts",
      summary:
        "Built a DeFi leverage protocol with friends. Wrote the Solidity periphery contract (Assistant.sol for token and ETH swaps, WETH wrapping, slippage protection, Multicall, mint and burn), governance Timelock and Governor contracts, and Hardhat test suites. Ran the technical Twitter account in 2024.",
      stack: ["Solidity", "Hardhat", "DeFi", "Governance"],
    },
    {
      id: "keeperdao",
      period: "Apr 2022",
      name: "KeeperDAO (Rook App)",
      kind: "Web3 E2E suite",
      specFile: "synpress-wallet.spec.ts",
      summary:
        "Short crypto engagement paid in tokens. Built Synpress (Cypress + MetaMask) end-to-end tests covering wallet login, limit-order submission, and order API intercepts, plus a patch-package fix for a bug inside Synpress itself.",
      stack: ["Synpress", "Cypress", "MetaMask", "API Intercepts"],
    },
    {
      id: "playwright-boilerplates",
      period: "2025–2026",
      name: "Playwright Boilerplates",
      kind: "Open-source templates",
      specFile: "page-factory.spec.ts",
      summary:
        "Companion starter repos for crashnaut.com posts: a vanilla Page Object Model setup built around a single pageFactory, and a 3-Amigos Playwright BDD boilerplate for teams that actually need Gherkin.",
      stack: ["Playwright", "TypeScript", "POM", "BDD"],
      href: site.github,
      hrefLabel: "View on GitHub",
    },
    {
      id: "upb",
      period: "2026",
      name: "Ultimate Personal Budget",
      kind: "Web app",
      specFile: "budget-demo.spec.ts",
      summary:
        "Bilingual (English and Portuguese) personal budgeting app on Firebase with Google and Apple sign-in. Ships with zero-backend demo personas (Bob, Alice, and Carla) so anyone can test it before creating an account.",
      stack: ["Firebase", "TypeScript", "i18n (EN/PT)", "Demo Personas"],
    },
    {
      id: "crashnaut-site",
      period: "2026",
      name: "crashnaut.com",
      kind: "Writing & lab",
      specFile: "test-wall.spec.ts",
      summary:
        "This site: prerendered SvelteKit, inline SVG diagrams, deterministic post sigils, a Playwright + axe accessibility suite, and a house style guide extracted from 52,000 words of pre-AI university writing.",
      stack: ["SvelteKit", "Playwright", "axe-core", "SVG"],
      href: "/blog",
      hrefLabel: "Read the crash log",
    },
    {
      id: "homelab",
      period: "2025–2026",
      name: "Nix Flakes & Local AI Lab",
      kind: "Infrastructure",
      specFile: "flake-check.spec.ts",
      summary:
        "Declarative Nix flake configuration for reproducible SDET macOS machines, plus self-hosted AI assistant experiments on a Mac mini running local Qwen models alongside a git-synced Logseq second brain.",
      stack: ["Nix", "Local LLMs", "Logseq", "macOS"],
    },
  ]

  // Scroll & playful state
  let scrollProgress = $state(0)
  let activeId = $state("company")
  let visitedIds = $state<string[]>(["company"])
  let chaosMode = $state(false)
  let bugCaught = $state(false)
  let bugEscapes = $state(0)
  let bugQuip = $state("")

  const bugQuips = [
    "Works in CI. Still walking.",
    "No test covered the beetle.",
    "Feature, honestly.",
    "Logged. Still on the rail.",
    "You can catch it. You cannot delete it.",
  ]
  let bootStep = $state(4)
  let reducedMotion = $state(false)

  const bootLines = [
    "$ npx crashnaut run career.spec.ts --timeline=reverse",
    "  loading 14+ years of test logs (Dublin -> London -> Goiânia)...",
    "  calibrating test wall grid [20mm / 100mm]...",
    "  ready. scroll down to execute each milestone.",
  ]

  let timelineEl: HTMLElement | undefined = $state()

  const activeLog = $derived.by(() => {
    if (activeId === "company") {
      return chaosMode
        ? {
            tag: "WARN",
            tone: "warn" as StepState,
            file: "crashnaut-ltd.spec.ts",
            msg: "Warning: founder is writing Playwright tests instead of updating LinkedIn",
          }
        : {
            tag: "PASS",
            tone: "pass" as StepState,
            file: "crashnaut-ltd.spec.ts",
            msg: "running Crashnaut Ltd: FinTech test automation (incl. MoneyLion)",
          }
    }

    const job = career.find((c) => c.id === activeId)
    if (job) {
      if (chaosMode) {
        return {
          tag: job.chaosStatus === "fail" ? "FAIL" : "WARN",
          tone: job.chaosStatus,
          file: job.specFile,
          msg: job.chaosLine,
        }
      }
      return {
        tag: "PASS",
        tone: "pass" as StepState,
        file: job.specFile,
        msg: job.logLine,
      }
    }

    if (activeId === "projects") {
      return chaosMode
        ? {
            tag: "FAIL",
            tone: "fail" as StepState,
            file: "side-projects.spec.ts",
            msg: "ScopeCreepError: started a Nix flake, ended up rewriting the whole desk",
          }
        : {
            tag: "PASS",
            tone: "pass" as StepState,
            file: "side-projects.spec.ts",
            msg: `${projects.length} builds verified: Solidity, Synpress, Playwright, Firebase, Nix`,
          }
    }

    return chaosMode
      ? {
          tag: "WARN",
          tone: "warn" as StepState,
          file: "off-the-clock.spec.ts",
          msg: "DepthWarning: 40m dive complete, safety stop required before deploy",
        }
      : {
          tag: "DONE",
          tone: "pass" as StepState,
          file: "career.spec.ts",
          msg: "all milestones executed. exit code 0. drop a note in the comments.",
        }
  })

  const stats = $derived.by(() => {
    const total = career.length + 1
    if (chaosMode) {
      const fails = career.filter((c) => c.chaosStatus === "fail").length
      const warns = total - fails
      return { passed: 0, warned: warns, failed: fails }
    }
    const passed = visitedIds.filter(
      (id) => id === "company" || career.some((c) => c.id === id),
    ).length
    return { passed, warned: 0, failed: 0 }
  })

  function badgeFor(job: CareerEntry): { label: string; state: StepState } {
    if (chaosMode) {
      return job.chaosStatus === "fail"
        ? { label: "FAIL", state: "fail" }
        : { label: "WARN", state: "warn" }
    }
    if (activeId === job.id) {
      return job.initialStatus === "warn"
        ? { label: "WARN -> PASS", state: "warn" }
        : { label: "RUNNING", state: "pass" }
    }
    if (visitedIds.includes(job.id)) {
      return { label: "PASS", state: "pass" }
    }
    return { label: "QUEUED", state: "warn" }
  }

  function rerunBoot() {
    chaosMode = false
    if (reducedMotion) {
      bootStep = bootLines.length
      return
    }
    bootStep = 0
    bootLines.forEach((_, idx) => {
      setTimeout(
        () => {
          bootStep = idx + 1
        },
        (idx + 1) * 260,
      )
    })
  }

  function toggleChaos() {
    chaosMode = !chaosMode
  }

  function catchBug() {
    if (!bugCaught) {
      bugCaught = true
      bugQuip = bugQuips[bugEscapes % bugQuips.length]
    } else {
      bugCaught = false
      bugEscapes += 1
      bugQuip = ""
    }
  }

  onMount(() => {
    reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (!reducedMotion) {
      rerunBoot()
    }

    let raf = 0
    const updateScroll = () => {
      raf = 0
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / max))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll)
    }

    updateScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })

    const targets = document.querySelectorAll<HTMLElement>("[data-milestone]")
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const id = entry.target.getAttribute("data-milestone")
          if (!id) continue
          activeId = id
          if (!visitedIds.includes(id)) {
            visitedIds = [...visitedIds, id]
          }
        }
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: 0.01 },
    )

    targets.forEach((el) => observer.observe(el))

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      observer.disconnect()
    }
  })
</script>

<Seo
  title="About Mike Sell · Career & Project Log | Crashnaut"
  description="From Dublin physics labs and oil-well sensors to London QA teams, BairesDev, and running Crashnaut Ltd. A playful, scroll-driven career and project log."
  canonical={`${site.url}/about`}
  keywords="Mike Sell, about, SDET career history, BairesDev, Crashnaut Ltd, Playwright, side projects"
  schema={[personJsonLd()]}
/>

<div class="about-page">
  <header class="wall hero-wall">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">Flight recorder · career.spec.ts</p>
        <h1>Physics grad who never stopped breaking things on purpose.</h1>
        <p class="lede">
          I’m Mike Sell. I started out simulating magnetic bearings in Dublin
          and oil-well sensors in the UK, then spent the next decade automating
          tests across banking, retail, healthcare AI, and IoT. Today I run my
          own company, Crashnaut Ltd.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#history">Run the timeline</a>
          <button
            type="button"
            class="btn btn-ghost"
            onclick={toggleChaos}
            aria-pressed={chaosMode}
          >
            {chaosMode ? "Fix the suite" : "Break the suite"}
          </button>
        </div>
      </div>

      <div
        class="terminal"
        class:chaos={chaosMode}
        role="region"
        aria-label="Interactive career test runner terminal"
      >
        <div class="terminal-bar">
          <div class="dots" aria-hidden="true">
            <span class="dot red"></span>
            <span class="dot amber"></span>
            <span class="dot green"></span>
          </div>
          <span class="term-title">crashnaut@test-wall: ~/career</span>
          <button type="button" class="term-btn" onclick={rerunBoot}>
            Re-run
          </button>
        </div>
        <div class="terminal-body">
          {#each bootLines.slice(0, bootStep) as line, i}
            <p class="term-line" class:cmd={i === 0}>{line}</p>
          {/each}
          <div class="term-live" aria-live="polite">
            <span class="term-badge {activeLog.tone}">{activeLog.tag}</span>
            <span class="term-file">{activeLog.file}</span>
            <span class="term-msg">{activeLog.msg}</span>
          </div>
          <div class="term-footer">
            <span>
              <strong class="ok">{stats.passed} passed</strong> ·
              <strong class="warn">{stats.warned} warn</strong> ·
              <strong class="fail">{stats.failed} fail</strong>
            </span>
            <span class="term-pct">{Math.round(scrollProgress * 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- Sticky compact HUD bar that tracks scroll + lets readers toggle Chaos Mode anywhere -->
  <div class="hud-strip" class:chaos={chaosMode} class:bug-caught={bugCaught}>
    <div class="container hud-inner">
      <div class="hud-status">
        <span class="term-badge {activeLog.tone}">{activeLog.tag}</span>
        <code class="hud-file">{activeLog.file}</code>
        <span class="hud-msg"
          >{bugCaught && bugQuip ? bugQuip : activeLog.msg}</span
        >
      </div>
      <div class="hud-controls">
        <button
          type="button"
          class="hud-bug-btn"
          class:caught={bugCaught}
          onclick={catchBug}
          title={bugCaught
            ? "Release the bug back onto the rail"
            : "Catch the bug before it reaches production"}
        >
          {#if bugCaught}
            Bug caught (0 in prod)
          {:else}
            Bug on rail{bugEscapes > 0 ? ` #${bugEscapes + 1}` : ""}
          {/if}
        </button>
        <button
          type="button"
          class="hud-chaos-btn"
          onclick={toggleChaos}
          aria-pressed={chaosMode}
        >
          {chaosMode ? "Fix suite" : "Chaos mode"}
        </button>
      </div>
    </div>
    <div class="hud-progress" aria-hidden="true">
      <div
        class="hud-progress-fill"
        style={`transform: scaleX(${scrollProgress})`}
      ></div>
    </div>
  </div>

  <div class="container body-grid" bind:this={timelineEl}>
    <!-- Left scroll-driven animation rail (visible on desktop) -->
    <aside class="runner-rail" aria-label="Scroll progress test rail">
      <div class="rail-sticky">
        <div class="rail-head">
          <span class="meta">Run progress</span>
          <span class="rail-pct">{Math.round(scrollProgress * 100)}%</span>
        </div>

        <div class="rail-track-wrap">
          <div class="rail-ruler" aria-hidden="true">
            {#each Array.from({ length: 11 }) as _, tick}
              <span class="tick" class:major={tick % 5 === 0}></span>
            {/each}
          </div>

          <div class="rail-line" aria-hidden="true">
            <div
              class="rail-fill"
              class:chaos={chaosMode}
              style={`height: ${scrollProgress * 100}%`}
            ></div>
          </div>

          <!-- Rotating crash-test calibration dial gliding along the track -->
          <div
            class="rail-dial"
            aria-hidden="true"
            style={`top: ${scrollProgress * 100}%; transform: translate(-50%, -50%) rotate(${scrollProgress * 540}deg)`}
          >
            <Mark size={26} />
          </div>

          <!-- Cheeky ladybug crawling down the scroll rail (clickable!) -->
          <button
            type="button"
            class="ladybug"
            class:caught={bugCaught}
            class:chaos={chaosMode}
            style={`top: ${Math.min(96, scrollProgress * 100 + 4)}%`}
            onclick={catchBug}
            aria-label={bugCaught
              ? "Bug caught! Click to release it back onto the test rail"
              : "A tiny ladybug crawling down the test rail. Click to catch it before production"}
          >
            <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
              <!-- legs -->
              <path
                d="M7 11 L3 8 M7 17 L2 17 M7 23 L3 26 M25 11 L29 8 M25 17 L30 17 M25 23 L29 26"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
              <!-- antennae -->
              <path
                d="M13 7 L10 3 M19 7 L22 3"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              />
              <!-- head -->
              <circle cx="16" cy="9" r="4.2" fill="currentColor" />
              <!-- shell -->
              <ellipse
                cx="16"
                cy="19"
                rx="8.5"
                ry="9.5"
                fill={bugCaught ? "var(--pass)" : "var(--fail)"}
                stroke="currentColor"
                stroke-width="1.8"
              />
              <!-- center split -->
              <line
                x1="16"
                y1="10"
                x2="16"
                y2="28.5"
                stroke="currentColor"
                stroke-width="1.6"
              />
              <!-- spots -->
              <circle cx="12" cy="16" r="1.5" fill="currentColor" />
              <circle cx="20" cy="16" r="1.5" fill="currentColor" />
              <circle cx="12.5" cy="22.5" r="1.5" fill="currentColor" />
              <circle cx="19.5" cy="22.5" r="1.5" fill="currentColor" />
            </svg>
          </button>
        </div>

        <p class="rail-caption">
          {#if bugCaught}
            {bugQuip} Click the beetle to release another one.
          {:else if chaosMode}
            Chaos mode active. Checks flipped to warn and fail.
          {:else}
            Scroll to step through the suite. Click the beetle to catch it.
          {/if}
        </p>
      </div>
    </aside>

    <!-- Main narrative column -->
    <div class="main-col">
      <!-- Present: Own company -->
      <section
        id="history"
        class="section company-card"
        class:chaos={chaosMode}
        data-milestone="company"
        aria-labelledby="company-title"
      >
        <div class="section-top">
          <div>
            <p class="meta">Now · Independent</p>
            <h2 id="company-title">My own company: Crashnaut Ltd</h2>
          </div>
          <span class="status-pill {chaosMode ? 'warn' : 'pass'}">
            {chaosMode ? "WARN" : "ACTIVE"}
          </span>
        </div>
        <p class="section-lede">
          After years of agency placements and embedded product teams, I now run
          my own company, <strong>Crashnaut Ltd</strong> (registered in Ireland,
          working remotely from Brazil on US hours). I partner directly with engineering
          teams to build Playwright suites, wire CI/CD quality gates, and catch payment
          and data bugs before release.
        </p>
        <p class="section-lede">
          Through Crashnaut, I spent over two years embedded with
          <strong>MoneyLion</strong> as a senior SDET, architecting Playwright and
          TypeScript Page Object Model suites across their embedded financial marketplace
          (credit cards, personal loans, mortgages, banking, and auto insurance)
          and wiring blocking GitHub Actions, Docker, and AWS test runs into every
          deploy.
        </p>
        <div class="company-links">
          <a class="link" href="/contact">How an engagement runs</a>
          <a class="link" href="/blog">Read the crash log</a>
        </div>
      </section>

      <!-- Employment History: BairesDev and back -->
      <section class="section" aria-labelledby="employment-title">
        <div class="section-header">
          <h2 id="employment-title">Employment history (BairesDev and back)</h2>
          <p class="meta">
            Reverse chronological · every milestone updates the runner
          </p>
        </div>

        <ol class="timeline">
          {#each career as job}
            {@const badge = badgeFor(job)}
            <li
              class="milestone"
              class:active={activeId === job.id}
              class:visited={visitedIds.includes(job.id)}
              class:chaos={chaosMode}
              data-milestone={job.id}
            >
              <div class="milestone-head">
                <div>
                  <p class="meta">
                    {job.period} · {job.location}
                  </p>
                  <h3>
                    {job.company}
                    <span class="role">{job.role}</span>
                  </h3>
                </div>
                <span class="status-pill {badge.state}">{badge.label}</span>
              </div>

              <div class="mini-term" aria-hidden="true">
                <span class="prompt">$</span>
                <span class="spec">{job.specFile}</span>
                <span class="arrow">→</span>
                <span class="out {chaosMode ? job.chaosStatus : 'pass'}">
                  {chaosMode ? job.chaosLine : job.logLine}
                </span>
              </div>

              <p class="summary">{job.summary}</p>

              <ul class="highlights">
                {#each job.highlights as item}
                  <li>{item}</li>
                {/each}
              </ul>

              <ul class="stack" aria-label={`Technologies at ${job.company}`}>
                {#each job.stack as tech}
                  <li>{tech}</li>
                {/each}
              </ul>
            </li>
          {/each}
        </ol>
      </section>

      <!-- Project History -->
      <section
        class="section"
        data-milestone="projects"
        aria-labelledby="projects-title"
      >
        <div class="section-header">
          <h2 id="projects-title">Project history</h2>
          <p class="meta">
            Side builds, smart contracts, open-source boilerplates, and lab work
          </p>
        </div>

        <ul class="project-grid">
          {#each projects as project}
            <li class="project-card" class:chaos={chaosMode}>
              <div class="project-top">
                <span class="meta">{project.period} · {project.kind}</span>
                <span class="status-pill {chaosMode ? 'fail' : 'pass'}">
                  {chaosMode ? "WIP" : "SHIPPED"}
                </span>
              </div>
              <h3>{project.name}</h3>
              <p class="project-spec">
                <code>{project.specFile}</code>
              </p>
              <p class="project-body">{project.summary}</p>
              <div class="project-foot">
                <ul class="stack" aria-label={`Stack for ${project.name}`}>
                  {#each project.stack as tech}
                    <li>{tech}</li>
                  {/each}
                </ul>
                {#if project.href}
                  <a
                    class="link project-link"
                    href={project.href}
                    rel={project.href.startsWith("http")
                      ? "external"
                      : undefined}>{project.hrefLabel}</a
                  >
                {/if}
              </div>
            </li>
          {/each}
        </ul>
      </section>

      <WhyAsk />

      <!-- Off the clock -->
      <section
        class="section human-box"
        data-milestone="human"
        aria-labelledby="human-title"
      >
        <h2 id="human-title">Off the clock</h2>
        <div class="human-grid">
          <p>
            Born in London, studied in Dublin, now based in Goiânia, Brazil.
            When I’m not hunting flaky waits or tuning a Nix flake, I’m usually
            underwater: SDI Sidemount and TDI Nitrox certified, qualified to 40
            meters.
          </p>
          <p>
            I keep a git-synced Logseq second brain, tinker with local LLMs on a
            Mac mini, and try to write about testing the way a physicist writes
            a lab report: define the thing, measure it, and say what broke.
          </p>
        </div>
      </section>

      <!-- Comments section enabled at the end -->
      <section class="section comments-wrap" aria-labelledby="comments-title">
        <div class="section-header">
          <h2 id="comments-title">Leave a note (or file a bug)</h2>
          <p class="meta">
            Worked together before, spotted a typo, or want to argue about
            Playwright vs Cypress? Say hello below.
          </p>
        </div>
        <Comments />
      </section>
    </div>
  </div>
</div>

<style>
  .about-page {
    /* Scoped high-contrast terminal palette (works in light and dark themes) */
    --term-bg: #0b1626;
    --term-bar: #11223a;
    --term-border: #253b5c;
    --term-ink: #eef1f4;
    --term-muted: #9eb0c7;
    --term-pass: #5ee2a0;
    --term-warn: #ffd23d;
    --term-fail: #ff7b8e;
    --term-info: #8eb4ff;
  }

  /* ── Hero ────────────────────────────────────────────────────── */
  .hero-wall {
    padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(2.5rem, 5vw, 3.75rem);
  }

  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
    gap: clamp(1.5rem, 4vw, 3rem);
    align-items: center;
  }

  .eyebrow {
    font-family: var(--mono-font);
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--ink-2);
    margin-bottom: 0.75rem;
  }

  h1 {
    font-size: clamp(2.35rem, 1.5rem + 3.4vw, 4rem);
    line-height: 0.98;
    letter-spacing: -0.015em;
  }

  .lede {
    margin-top: 1.15rem;
    max-width: 52ch;
    font-size: var(--step-1);
    line-height: 1.55;
    color: var(--ink-2);
  }

  .hero-actions {
    margin-top: 1.5rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
  }

  /* ── Hero Terminal ───────────────────────────────────────────── */
  .terminal {
    border: 2px solid var(--ink);
    border-radius: var(--radius);
    background: var(--term-bg);
    color: var(--term-ink);
    font-family: var(--mono-font);
    font-size: 0.82rem;
    line-height: 1.55;
    overflow: hidden;
    box-shadow: 6px 6px 0 var(--ink);
    transition:
      border-color 0.2s,
      box-shadow 0.2s;
  }

  .terminal.chaos {
    border-color: var(--fail);
    box-shadow: 6px 6px 0 var(--fail);
  }

  .terminal-bar {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.55rem 0.85rem;
    background: var(--term-bar);
    border-bottom: 1px solid var(--term-border);
  }

  .dots {
    display: inline-flex;
    gap: 0.35rem;
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .dot.red {
    background: #ff5f56;
  }
  .dot.amber {
    background: #ffbd2e;
  }
  .dot.green {
    background: #27c93f;
  }

  .term-title {
    color: var(--term-muted);
    font-size: 0.76rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .term-btn {
    margin-left: auto;
    font-family: var(--mono-font);
    font-size: 0.74rem;
    padding: 0.2rem 0.55rem;
    border: 1px solid var(--term-border);
    border-radius: var(--radius);
    color: var(--term-ink);
    background: transparent;
  }

  .term-btn:hover {
    border-color: var(--signal);
    color: var(--signal);
  }

  .terminal-body {
    padding: 0.9rem 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .term-line {
    color: var(--term-muted);
    word-break: break-word;
  }

  .term-line.cmd {
    color: var(--term-ink);
    font-weight: 500;
  }

  .term-live {
    margin-top: 0.5rem;
    padding: 0.6rem 0.7rem;
    border-radius: var(--radius);
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--term-border);
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.45rem;
  }

  .term-badge {
    display: inline-block;
    font-family: var(--mono-font);
    font-size: 0.72rem;
    font-weight: 500;
    padding: 0.1rem 0.45rem;
    border-radius: 2px;
    flex: none;
  }

  .term-badge.pass {
    background: var(--pass);
    color: #fff;
  }
  .term-badge.warn {
    background: var(--signal);
    color: var(--target-ink);
  }
  .term-badge.fail {
    background: var(--fail);
    color: #fff;
  }

  .term-file {
    color: var(--term-info);
    font-weight: 500;
  }

  .term-msg {
    color: var(--term-ink);
  }

  .term-footer {
    margin-top: 0.55rem;
    padding-top: 0.55rem;
    border-top: 1px dashed var(--term-border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.76rem;
    color: var(--term-muted);
  }

  .term-footer .ok {
    color: var(--term-pass);
    font-weight: 500;
  }
  .term-footer .warn {
    color: var(--term-warn);
    font-weight: 500;
  }
  .term-footer .fail {
    color: var(--term-fail);
    font-weight: 500;
  }

  .term-pct {
    font-variant-numeric: tabular-nums;
    color: var(--term-ink);
  }

  /* ── Sticky HUD strip ────────────────────────────────────────── */
  .hud-strip {
    position: sticky;
    top: calc(var(--header-height) - 1px);
    z-index: 15;
    background: var(--surface);
    border-bottom: 1px solid var(--line);
  }

  .hud-strip.chaos {
    border-bottom-color: var(--fail);
  }

  .hud-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 0.55rem;
  }

  .hud-status {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    min-width: 0;
    font-family: var(--mono-font);
    font-size: 0.8rem;
  }

  .hud-file {
    flex: none;
    background: var(--surface-2);
    border: 1px solid var(--line);
    padding: 0.08rem 0.4rem;
    font-size: 0.76rem;
  }

  .hud-msg {
    color: var(--ink-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .hud-controls {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex: none;
  }

  .hud-bug-btn,
  .hud-chaos-btn {
    font-family: var(--ui-font);
    font-size: 0.8rem;
    font-weight: 600;
    padding: 0.28rem 0.65rem;
    border-radius: var(--radius);
    border: 1px solid var(--line);
    background: var(--surface-2);
    color: var(--ink);
    white-space: nowrap;
    transition:
      border-color 0.15s,
      background-color 0.15s,
      color 0.15s;
  }

  .hud-bug-btn.caught {
    background: var(--pass);
    border-color: var(--pass);
    color: #fff;
  }

  .hud-chaos-btn[aria-pressed="true"] {
    background: var(--fail);
    border-color: var(--fail);
    color: #fff;
  }

  .hud-bug-btn:hover,
  .hud-chaos-btn:hover {
    border-color: var(--ink);
  }

  .hud-progress {
    height: 3px;
    background: var(--surface-2);
    overflow: hidden;
  }

  .hud-progress-fill {
    height: 100%;
    background: var(--signal);
    transform-origin: left center;
    transition: transform 80ms linear;
  }

  .hud-strip.chaos .hud-progress-fill {
    background: var(--fail);
  }

  /* ── Main Layout + Scroll Rail ───────────────────────────────── */
  .body-grid {
    display: grid;
    grid-template-columns: 9.5rem minmax(0, 1fr);
    gap: clamp(1.5rem, 4vw, 3.25rem);
    padding-top: clamp(2.25rem, 5vw, 3.5rem);
    align-items: start;
  }

  .runner-rail {
    height: 100%;
  }

  .rail-sticky {
    position: sticky;
    top: calc(var(--header-height) + 4.5rem);
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .rail-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    border-bottom: 2px solid var(--ink);
    padding-bottom: 0.35rem;
  }

  .rail-pct {
    font-family: var(--mono-font);
    font-size: 0.85rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }

  .rail-track-wrap {
    position: relative;
    height: 22rem;
    margin-block: 0.5rem;
  }

  .rail-ruler {
    position: absolute;
    inset: 0 auto 0 0.75rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    pointer-events: none;
  }

  .tick {
    display: block;
    width: 8px;
    height: 1px;
    background: var(--line);
  }

  .tick.major {
    width: 16px;
    height: 2px;
    background: var(--ink-3);
  }

  .rail-line {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 52%;
    width: 3px;
    transform: translateX(-50%);
    background: var(--line);
    border-radius: 2px;
    overflow: hidden;
  }

  .rail-fill {
    width: 100%;
    background: var(--pass);
    transition:
      height 80ms linear,
      background-color 0.2s;
  }

  .rail-fill.chaos {
    background: var(--fail);
  }

  .rail-dial {
    position: absolute;
    left: 52%;
    pointer-events: none;
    display: grid;
    place-items: center;
    background: var(--bg);
    border-radius: 50%;
    padding: 2px;
    transition: top 80ms linear;
  }

  .ladybug {
    position: absolute;
    left: 82%;
    transform: translate(-50%, -50%);
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    color: var(--ink);
    border-radius: 50%;
    transition:
      top 120ms linear,
      transform 0.2s ease;
  }

  .ladybug:hover {
    transform: translate(-50%, -50%) scale(1.18) rotate(-8deg);
  }

  .ladybug.chaos {
    animation: bug-jitter 0.35s infinite alternate ease-in-out;
  }

  .ladybug.caught {
    transform: translate(-50%, -50%) rotate(180deg);
  }

  @keyframes bug-jitter {
    from {
      transform: translate(-50%, -50%) rotate(-12deg);
    }
    to {
      transform: translate(-50%, -50%) rotate(12deg);
    }
  }

  .rail-caption {
    font-family: var(--ui-font);
    font-size: 0.8rem;
    line-height: 1.45;
    color: var(--ink-3);
  }

  /* ── Content Sections ────────────────────────────────────────── */
  .main-col {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: clamp(3rem, 6vw, 4.5rem);
  }

  .section-header {
    margin-bottom: 1.25rem;
  }

  .section-header h2,
  .company-card h2,
  .human-box h2 {
    font-size: var(--step-3);
    line-height: 1.05;
  }

  .section-header .meta {
    margin-top: 0.35rem;
  }

  .status-pill {
    display: inline-flex;
    align-items: center;
    font-family: var(--mono-font);
    font-size: 0.74rem;
    font-weight: 500;
    padding: 0.22rem 0.55rem;
    border-radius: var(--radius);
    white-space: nowrap;
    flex: none;
  }

  .status-pill.pass {
    background: var(--pass);
    color: #fff;
  }

  .status-pill.warn {
    background: var(--signal);
    color: var(--target-ink);
  }

  .status-pill.fail {
    background: var(--fail);
    color: #fff;
  }

  /* ── Own company spotlight ───────────────────────────────────── */
  .company-card {
    border: 2px solid var(--ink);
    border-top: 5px solid var(--ink);
    padding: clamp(1.25rem, 3vw, 1.85rem);
    background: var(--surface);
  }

  .company-card.chaos {
    border-color: var(--warn);
  }

  .section-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .section-lede {
    margin-top: 0.9rem;
    color: var(--ink-2);
    max-width: 64ch;
  }

  .company-links {
    margin-top: 1.1rem;
    display: flex;
    flex-wrap: wrap;
    gap: 1.25rem;
    font-family: var(--ui-font);
    font-weight: 600;
  }

  /* ── Employment Timeline ─────────────────────────────────────── */
  .timeline {
    list-style: none;
    border-top: 3px solid var(--ink);
  }

  .milestone {
    padding: 1.5rem 0 1.65rem 1.25rem;
    border-bottom: 1px solid var(--line);
    border-left: 3px solid var(--line);
    transition:
      border-left-color 0.25s ease,
      background-color 0.25s ease;
  }

  .milestone.visited {
    border-left-color: var(--pass);
  }

  .milestone.active {
    border-left-color: var(--signal);
    background: hsla(var(--signal-hsl), 0.05);
  }

  .milestone.chaos {
    border-left-color: var(--fail);
  }

  .milestone-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .milestone h3 {
    margin-top: 0.2rem;
    font-size: var(--step-2);
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.3rem 0.65rem;
  }

  .milestone .role {
    font-family: var(--ui-font);
    font-weight: 500;
    font-size: 0.95rem;
    color: var(--ink-2);
  }

  .mini-term {
    margin-top: 0.85rem;
    padding: 0.45rem 0.7rem;
    border-radius: var(--radius);
    background: var(--term-bg);
    color: var(--term-ink);
    font-family: var(--mono-font);
    font-size: 0.78rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    align-items: baseline;
  }

  .mini-term .prompt {
    color: var(--term-muted);
  }

  .mini-term .spec {
    color: var(--term-info);
  }

  .mini-term .arrow {
    color: var(--term-muted);
  }

  .mini-term .out.pass {
    color: var(--term-pass);
  }
  .mini-term .out.warn {
    color: var(--term-warn);
  }
  .mini-term .out.fail {
    color: var(--term-fail);
  }

  .summary {
    margin-top: 0.85rem;
    max-width: 66ch;
    color: var(--ink);
  }

  .highlights {
    margin-top: 0.7rem;
    padding-left: 1.2rem;
    max-width: 66ch;
    color: var(--ink-2);
    font-size: 0.98rem;
  }

  .highlights li + li {
    margin-top: 0.35rem;
  }

  .stack {
    margin-top: 0.95rem;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .stack li {
    font-family: var(--mono-font);
    font-size: 0.76rem;
    padding: 0.16rem 0.5rem;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--surface-2);
    color: var(--ink-2);
  }

  /* ── Projects Grid ───────────────────────────────────────────── */
  .project-grid {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }

  .project-card {
    display: flex;
    flex-direction: column;
    padding: 1.25rem;
    border: 1px solid var(--line);
    border-top: 3px solid var(--ink);
    background: var(--surface);
    transition: border-top-color 0.2s;
  }

  .project-card.chaos {
    border-top-color: var(--fail);
  }

  .project-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .project-card h3 {
    margin-top: 0.55rem;
    font-size: 1.35rem;
  }

  .project-spec {
    margin-top: 0.3rem;
  }

  .project-body {
    margin-top: 0.7rem;
    color: var(--ink-2);
    font-size: 0.96rem;
    line-height: 1.58;
    flex: 1;
  }

  .project-foot {
    margin-top: 0.6rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .project-link {
    align-self: flex-start;
    font-family: var(--ui-font);
    font-weight: 600;
    font-size: 0.92rem;
  }

  /* ── Off the clock ───────────────────────────────────────────── */
  .human-box {
    padding: clamp(1.25rem, 3vw, 1.85rem);
    border: 1px dashed var(--ink-3);
    border-radius: var(--radius);
    background: var(--surface);
  }

  .human-grid {
    margin-top: 0.9rem;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
    color: var(--ink-2);
  }

  /* ── Comments ────────────────────────────────────────────────── */
  .comments-wrap {
    padding-top: 1.5rem;
    border-top: 3px solid var(--ink);
  }

  /* ── Responsive ──────────────────────────────────────────────── */
  @media (max-width: 960px) {
    .hero-grid {
      grid-template-columns: 1fr;
    }

    .body-grid {
      grid-template-columns: 1fr;
    }

    .runner-rail {
      display: none;
    }

    /* The rail caption is gone here, so a caught quip has to stay readable in the HUD. */
    .hud-strip.bug-caught .hud-msg {
      white-space: normal;
    }
  }

  @media (max-width: 720px) {
    .project-grid,
    .human-grid {
      grid-template-columns: 1fr;
    }

    .hud-msg {
      display: none;
    }

    .hud-strip.bug-caught .hud-msg {
      display: block;
      white-space: normal;
    }
  }

  @media (max-width: 520px) {
    .hud-inner {
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .milestone {
      padding-left: 0.85rem;
    }

    .milestone-head,
    .section-top {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
    }
  }
</style>
