<script lang="ts">
  interface WhyItem {
    question: string
    answer: string
  }

  const items: WhyItem[] = [
    {
      question: "Why did the retry create a second charge?",
      answer:
        "The first attempt may already have settled. Without an idempotency key, a retry looks like a new payment.",
    },
    {
      question: "Why does the ledger not match the export?",
      answer:
        "One side rounded. The other truncated. Both look fine until someone reconciles.",
    },
    {
      question: "Why did this only fail after the cutoff?",
      answer:
        "The clock crossed a business day. The test used the machine’s timezone, not the bank’s.",
    },
    {
      question: "Why did staging go green?",
      answer: "Staging had yesterday’s data, and none of Friday’s retries.",
    },
    {
      question: "Why are we mocking the payment provider?",
      answer:
        "The mock never times out, never duplicates, and never returns pending. That is not the provider.",
    },
    {
      question: "Why is QA still the last step?",
      answer:
        "The defect is already in the branch. Finding it now costs a revert, not a question.",
    },
    {
      question: "Why did a passing suite still ship a bug?",
      answer: "The suite asserted the happy path. The customer hit the retry.",
    },
    {
      question: "Why ask this before the ticket is estimated?",
      answer:
        "A question now is a conversation. The same question in production is an incident.",
    },
  ]

  let asked = $state(0)

  const done = $derived(asked >= items.length)
  const shown = $derived(items.slice(0, asked))
  const label = $derived(
    done
      ? "Because."
      : asked === 0
        ? "Why?"
        : asked === 1
          ? "Why?"
          : "Why? Why?",
  )

  function ask() {
    if (done) return
    asked += 1
  }
</script>

<section class="why" aria-labelledby="why-title">
  <div class="why-copy">
    <h2 id="why-title">How I think</h2>
    <p>
      Most kids drop the “why?” phase around two or three. I never did. The
      useful questions show up early, while the answer can still change the
      design.
    </p>
    <button type="button" class="btn btn-ghost" onclick={ask} disabled={done}>
      {label}
    </button>
    {#if done}
      <p class="closer">Asking now is cheaper than finding it in production.</p>
    {:else}
      <p class="hint">Press the button. The next question is a test case.</p>
    {/if}
  </div>

  <ol class="why-list" class:empty={asked === 0} aria-live="polite">
    {#each shown as item, i (item.question)}
      <li>
        <p class="q">{item.question}</p>
        <p class="a">{item.answer}</p>
        <span class="n" aria-hidden="true"
          >{String(i + 1).padStart(2, "0")}</span
        >
      </li>
    {/each}
  </ol>
</section>

<style>
  .why {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: clamp(1.25rem, 3vw, 2.25rem);
    align-items: start;
  }

  .why-copy > * + * {
    margin-top: 0.9rem;
  }

  h2 {
    font-size: var(--step-3);
    line-height: 1.05;
  }

  .why-copy p {
    max-width: 38ch;
    color: var(--ink-2);
  }

  .hint,
  .closer {
    font-family: var(--ui-font);
    font-size: var(--step--1);
    color: var(--ink-3);
  }

  .closer {
    color: var(--ink);
    font-weight: 600;
  }

  .why-list {
    list-style: none;
    border-top: 3px solid var(--ink);
    min-height: 4.5rem;
  }

  .why-list.empty {
    border-top-color: var(--line);
  }

  .why-list li {
    position: relative;
    padding: 1rem 2.4rem 1.05rem 0;
    border-bottom: 1px solid var(--line);
  }

  .q {
    font-family: var(--ui-font);
    font-weight: 600;
    line-height: 1.35;
  }

  .a {
    margin-top: 0.3rem;
    color: var(--ink-2);
    line-height: 1.55;
  }

  .n {
    position: absolute;
    top: 1.05rem;
    right: 0;
    font-family: var(--ui-font);
    font-size: var(--step--1);
    color: var(--ink-3);
    font-variant-numeric: tabular-nums;
  }

  button:disabled {
    cursor: default;
    opacity: 0.85;
  }

  @media (max-width: 760px) {
    .why {
      grid-template-columns: 1fr;
    }
  }
</style>
