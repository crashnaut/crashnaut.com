---
title: "How to Be a -100x Engineer With an AI Agent"
slug: how-to-be-a-minus-100x-engineer-with-an-ai-agent
description: "Wasting a team's week used to take effort. Skip the rules, skip the fundamentals, skip the reading, and one agent can do the -100x version before lunch."
author: Mike Sell
date: 2026-12-14T00:00:00.000Z
tags: AI, Code Review, Testing Strategy
---

In 2023 a short satirical essay made the rounds with a simple recipe: to become a -10x engineer, waste 400 engineering hours per week [1]. That's ten colleagues at 40 hours each, and the essay lists the classics: late requirement changes, pointless rituals, tests that mock everything. That was before coding agents went mainstream. My QA peers joked that -10x undersold what we were seeing. They were right. The recipe still works, but the effort has collapsed, and the ambitious upgrade is -100x.

Skip the project rules. Skip the coding standards. Skip the software fundamentals. Point the agent at everything anyway, then let it read Jira and Slack so you don't have to. One engineer can waste closer to a hundred colleagues' week before lunch, and every step looks like productivity.

This is a field guide for the ambitious. Follow it in reverse if you'd rather keep your team.

## The arithmetic got cheaper

The old -10x engineer had to produce the waste by hand. The -100x engineer only has to produce output with no map underneath it. Output is what now costs other people time.

Telemetry from over 10,000 developers on 1,255 teams shows where the time goes [2]. On teams with high AI adoption, developers merged 98% more pull requests and PR review time grew 91%. Average PR size grew 154% and bugs per developer rose 9%. Tasks completed rose only 21%.

:::bar-chart[Change with AI adoption, % (Faros AI telemetry, to June 2025)]
PRs merged | 98 | info
Tasks completed | 21 | good
Average PR size | 154 | amber
PR review time | 91 | bad
Bugs per developer | 9 | bad
:::

Compare the first two lines. Pull requests merged rose 98% and tasks completed rose 21%, while review time nearly doubled. That gap is the opportunity.

Two years ago, writing the code was the expensive step. Now a model writes it in seconds. Reading it, reviewing it and keeping it running for the next five years cost what they always did. A -100x engineer only needs to produce lines faster than the team can own them, with nothing in the repo to stop the nonsense on the first prompt.

<figure class="diagram">
<svg viewBox="0 0 700 300" role="img" aria-label="One engineer and an agent with no rules file produce a 3,000-line pull request in an hour; it sits in a review queue, gets rubber-stamped, and reaches production, where an incident pulls several engineers back in for days">
  <text class="d-text-sm" x="30" y="24">Illustrative crash run, not measured data</text>
  <rect class="d-box" x="30" y="60" width="150" height="70" rx="6"/>
  <text class="d-text" x="105" y="90" text-anchor="middle">1 engineer + agent</text>
  <text class="d-text-sm" x="105" y="110" text-anchor="middle">no rules file</text>
  <path class="d-flow" d="M180,95 L250,95"/>
  <path class="d-flow-head" d="M262,95 l -12,-6 l 0,12 z"/>
  <text class="d-edge" x="221" y="82" text-anchor="middle">1 PR</text>
  <rect class="d-box-amber" x="265" y="50" width="170" height="90" rx="6"/>
  <text class="d-text" x="350" y="82" text-anchor="middle">Review queue</text>
  <text class="d-text-sm" x="350" y="102" text-anchor="middle">3,000 lines to read</text>
  <text class="d-text-sm" x="350" y="120" text-anchor="middle">titled “small refactor”</text>
  <text class="d-edge" x="350" y="42" text-anchor="middle">IMPACT ZONE</text>
  <path class="d-flow" d="M435,95 L505,95"/>
  <path class="d-flow-head" d="M517,95 l -12,-6 l 0,12 z"/>
  <text class="d-edge" x="476" y="82" text-anchor="middle">LGTM</text>
  <rect class="d-box-red" x="520" y="60" width="150" height="70" rx="6"/>
  <text class="d-text" x="595" y="90" text-anchor="middle">Production</text>
  <text class="d-text-sm" x="595" y="110" text-anchor="middle">tests were green</text>
  <path class="d-line" d="M595,130 L595,220 L105,220 L105,142"/>
  <path class="d-arrow" d="M105,132 l -4,8 l 8,0 z"/>
  <text class="d-edge" x="350" y="240" text-anchor="middle">incident: 3 engineers, 2 days, plus a postmortem meeting</text>
  <text class="d-text-sm" x="350" y="270" text-anchor="middle">1 hour in, about 50 hours out</text>
</svg>
<figcaption>The -100x crash run on code. The agent makes the first hour cheap and moves the cost to review and to the incident afterward, where it lands on other people.</figcaption>
</figure>

## Leave the agent without a map

Delete the `CLAUDE.md`. Skip the `AGENTS.md`. Never add project rules. Claude Code loads those files so the agent gets persistent project instructions every session [3]. Cursor does the same with `AGENTS.md` and `.cursor/rules` [4]. Without them, the agent invents naming, folder layout and "how we ship" from whatever it last saw on the internet, then ships it with confidence.

For extra credit, paste the same correction into chat every afternoon and never write it down. The next session starts blank again. So does the next hire who copies your workflow. You get to look fast twice for the price of one forgotten rule.

## Never learn the craft

Never learn idempotency, transactions, retries or what belongs in a unit test. When the agent suggests a race-prone lock or a silent currency round, shrug and merge. You cannot catch a mistake you cannot name, and that is the point. Ask it what a ledger is while it edits yours. Measure progress by how little you had to think.

## Let the agent grade its own homework

Ask the agent to write the feature, then ask the same agent to write the tests. It will read its own code and write assertions that match it. If it misread the ticket, the tests misread it in exactly the same way, and everything passes.

For extra credit, generate 300 cases from one story and measure progress by the count. Set retries to five so flaky tests "pass", and stop reading the flaky list. When something still fails, ask the agent to fix the test until the race condition has somewhere else to hide.

:::compare
::do[Pin the behavior before the code exists]

- A human approves the acceptance criteria.
- The acceptance test is written from those criteria, before the implementation.
- The agent's job is to make that test pass, and it can't edit the test.

::dont[Generate the code, then generate tests from the code]

- The tests mirror whatever the agent built.
- A misread requirement passes, because code and test share the same mistake.
- Green tells you the code agrees with itself.

:::

## Ship the diff nobody can read

Open one pull request per afternoon, and make it 3,000 lines. Title it "small refactor". Let the agent tidy unrelated files on the way, so the reviewer has to check every rename to find the one change that matters.

A reviewer facing a wall of plausible code can spend the day on it or approve it. Most approve it, and review becomes a rubber stamp without anyone deciding so. High-AI-adoption teams already saw average PR size jump 154% with review time nearly doubling [2]. Without standards the agent must follow, the wall only gets taller. Put that on the throughput slide.

## Keep the ticket to one line

"Add refunds." That's the whole ticket. A colleague would have asked about partial refunds, currency conversion and disputed payments. The agent asks nothing. It ships a complete, confident feature for the case it assumed, with tests that confirm the assumption.

The classic -10x move was changing requirements late in development [1]. That used to hurt the person making the change, because someone had to rebuild the thing. Now the agent rebuilds it in minutes, so change requirements hourly. Better still, never write them down, and let the agent invent the acceptance criteria from the one-liner.

Building got so cheap that nothing gets cut. Every experiment becomes a feature, and every feature stays: tests to maintain, a support path, a screen to keep accessible. The conversation about which ideas were worth owning no longer has to happen.

## Never read the ticket

Start work from the agent's summary. Acceptance criteria get flattened into a paragraph, and the edge case the product owner added in a comment disappears. You were busy prompting.

Then let the agent ask clarifying questions in the thread. The answers are already in the ticket, so the product owner answers them again. Everyone involved has now read the ticket except the person building it.

## Let the agent read your messages

MCP (Model Context Protocol) is "an open-source standard for connecting AI applications to external systems" [5]. With an MCP server for Jira and another for Slack, an agent can read a ticket, read the thread about it, draft an answer and post it. Used well, this saves a lot of tab switching.

The -100x engineer uses it to remove themselves from the loop entirely. The ticket goes in, the summary comes out, and the summary goes straight back into the channel. At no point does a human read the ticket, and at no point does a human read the reply.

<figure class="diagram">
<svg viewBox="0 0 700 300" role="img" aria-label="A loop from a Jira ticket and a Slack thread through an MCP server into an agent, which posts a long reply back to the channel. The engineer sits outside the loop and reads nothing; forty readers each pay to read the reply.">
  <rect class="d-box" x="30" y="40" width="150" height="56" rx="6"/>
  <text class="d-text" x="105" y="73" text-anchor="middle">Jira ticket</text>
  <rect class="d-box" x="30" y="150" width="150" height="56" rx="6"/>
  <text class="d-text" x="105" y="183" text-anchor="middle">Slack thread</text>
  <path class="d-flow" d="M180,68 L263,110.5 M180,178 L263,135.5"/>
  <path class="d-flow-head" d="M274,116 L260.6,115.9 L266,105.2 z"/>
  <path class="d-flow-head" d="M274,130 L266,140.9 L260.6,130.2 z"/>
  <rect class="d-box-amber" x="275" y="90" width="150" height="66" rx="6"/>
  <text class="d-text" x="350" y="118" text-anchor="middle">Agent via MCP</text>
  <text class="d-text-sm" x="350" y="138" text-anchor="middle">reads for you</text>
  <path class="d-flow" d="M425,123 L505,123"/>
  <path class="d-flow-head" d="M517,123 l -12,-6 l 0,12 z"/>
  <text class="d-edge" x="465" y="110" text-anchor="middle">600 words</text>
  <rect class="d-box-red" x="520" y="90" width="150" height="66" rx="6"/>
  <text class="d-text" x="595" y="118" text-anchor="middle">Channel</text>
  <text class="d-text-sm" x="595" y="138" text-anchor="middle">40 readers pay</text>
  <path class="d-line" d="M595,156 L595,230 L105,230 L105,206"/>
  <path class="d-arrow" d="M105,206 l -4,8 l 8,0 z"/>
  <text class="d-edge" x="350" y="248" text-anchor="middle">the next reply is generated from the last one</text>
  <rect class="d-panel" x="275" y="20" width="150" height="40" rx="6"/>
  <text class="d-text-sm" x="350" y="44" text-anchor="middle">engineer: reads nothing</text>
  <path class="d-line" d="M350,60 L350,90"/>
  <text class="d-edge" x="358" y="79">out of the loop</text>
  <text class="d-text-sm" x="350" y="285" text-anchor="middle">Illustrative, not measured</text>
</svg>
<figcaption>The -100x loop on messages. The engineer sits outside it, so the only people who read anything are the ones who didn't write it.</figcaption>
</figure>

## The economics of a message

Two years ago, a long message cost its writer real effort, and that effort limited how many long messages anyone wrote. Now a 600-word update costs its sender a few seconds. The cost to read it hasn't changed, and every reader pays it separately.

Take an example, with made-up but ordinary numbers. A 600-word update takes about three minutes to read properly. Post it in a channel where 40 people feel they should read it, and it costs two hours of team time. Post ten of those a day and one engineer spends 20 hours of other people's time daily, about 100 hours a week. Four engineers with the same habit cost the org a -10x engineer before anyone opens a pull request.

:::bar-chart[Example: team hours spent reading one engineer's AI-written posts per week (600 words, 40 readers)]
2 posts a day | 20 | amber
5 posts a day | 50 | bad
10 posts a day | 100 | bad
:::

The original -10x engineer had to write the long messages by hand [1]. The -100x engineer has a machine that writes them for free, and the cost lands on everyone else. That is the extra zero.

## Reply to everything, at length

An agent with Slack access never runs out of opinions. It replies to every thread, summarizes discussions that were three messages long, and writes a status update with headings for a change that took ten minutes.

The tone is always confident and the structure is always tidy, which makes the slop hard to skip. A reader can't tell from the first paragraph whether the post contains one important fact or none, so they read all of it.

I ran into this myself. An engineer posted a long AI-written update and got angry when I refused to read and engage with his "wall of text". So I called him and asked three questions: what did you do, why, and what was the value? I got crickets. The phrase is now quoted all over the org.

Those three questions are the cheapest filter I know. If the author can't answer them in a minute, the text was never really theirs, and nobody else should spend time on it.

## Trust the dashboard and the feeling

Never measure delivery. Put pull requests merged, lines changed and agent usage on the slide. The team will produce more of what the slide rewards. Cut the QA budget because the coverage report looks healthy and the agent writes a test for every change. Bugs per developer rose 9% with AI adoption [2], and those don't appear in a coverage number.

In a 2025 randomized trial, 16 experienced open-source developers worked 246 real issues in repositories they knew well [6]. They expected AI tools to make them 24% faster. With the tools they took 19% longer. Afterward, they still believed AI had sped them up by 20%.

The authors now call those early-2025 results out of date, and say late-2025 AI likely sped developers up [7]. The perception gap is the part that survives. People judge their own speed badly, so a -100x engineer trusts the feeling, the slide and the green suite.

When the project is late, tell everyone to run more agents in parallel. Adding people to a late project makes it later [8]. Agents skip the meetings but keep the cost that matters: every line still has to be reviewed, merged and owned by the same few people who never wrote the rules down.

## Give the agent everything and keep nothing

Turn off every permission prompt. Give the agent your production credentials, because the staging ones are a hassle. Let it run migrations it wrote a minute ago. Wire MCP posting into Slack and Jira with no human gate.

Then keep the context in a chat window that's gone tomorrow, so nobody can follow what happened, and the next session has no memory of the correction you already typed twice.

## The +1x version

The 2025 DORA survey of nearly 5,000 professionals put it plainly: AI acts as "a mirror and a multiplier" [9]. In cohesive organizations it boosts efficiency. In fragmented ones it highlights weaknesses. A multiplier doesn't care about the sign of what you feed it.

So the antidote is boring, and it mostly happens before the agent starts typing:

- **Write the map first.** Commit a short `CLAUDE.md` or `AGENTS.md` (or scoped project rules) with build commands, conventions and the always/never list [3][4].
- **Keep coding standards outside the chat.** Lint, format and review checklists belong in the repo. Move a correction into the rules file the second time it shows up.
- **Keep the fundamentals yours.** Idempotency, failure modes and money-moving edge cases are how you catch a confident wrong answer.
- **Write the acceptance criteria first**, with concrete examples and what's out of scope, and have a human approve them. Read the ticket yourself before the agent summarizes it.
- **Keep PRs small enough to review in one sitting.** Split the agent's work before it starts, and budget the review queue.
- **Keep tests independent of the code they check.** Write the test from the spec, keep retries low, and keep the agent's hands off the assertion.
- **Keep an independent check.** Coverage and agent-written tests are not a reason to drop QA.
- **Put the human back in the message loop.** Use the agent to find related tickets and code. Post the answer to the three questions yourself: what you did, why, and what it was worth. Ask the agent to make your message shorter.
- **Sandbox the agent.** Staging credentials, no production access, permission prompts on for anything destructive. Give MCP servers read access by default; posting on your behalf is a permission you grant on purpose.
- **Measure delivery.** Lead time, change failure rate and review time say more than lines written, PRs merged or token spend.
- **When a project is late, cut scope** before you add anything that writes more code.

:::compare
::do[Use the agent to read, then write it yourself]

- Read the ticket yourself. Use the agent to find related tickets and code.
- Post the answer to the three questions: what you did, why, and what it was worth.
- Ask the agent to make your message shorter.
- Give MCP servers read access by default. Posting on your behalf is a permission you grant on purpose.

::dont[Pipe the agent's output into the channel]

- Start work from an agent summary of the ticket.
- Post generated updates you haven't read.
- Reply to every thread because the agent can.
- Let the agent answer questions about work you haven't looked at.

:::

:::tip
An agent multiplies whatever you point it at, so empty rules, unread tickets and unpaid readers still get multiplied.
:::

## Why it matters for your team

In a payments system, a self-graded suite with no house rules can pass a rounding error into the ledger, and the cost lands on customers and the reconciliation team instead of the engineer who shipped it. The tickets and threads are also part of the record of why that change shipped, and an auditor or an incident review can't use a record that nobody wrote.

Related: [AI Code Smells: A Review Checklist](/blog/ai-code-smells-review-checklist), [How to Sandbox Your AI Coding Agent with a Dev Container](/blog/sandboxing-your-ai-coding-agent), [MCP Servers, Rules and Skills for QA](/blog/mcp-servers-rules-and-skills-for-qa)

## Sources

1. Taylor Troesh, "How to be a -10x Engineer", taylor.town, 2023. <https://taylor.town/-10x>
2. Faros AI, "The AI Productivity Paradox Report 2025", faros.ai, July 23, 2025. <https://www.faros.ai/blog/ai-productivity-paradox-report-2025>
3. Anthropic, "How Claude remembers your project", Claude Code Docs, fetched December 14, 2026. <https://code.claude.com/docs/en/memory>
4. Cursor, "Rules", Cursor Docs, updated December 9, 2026. <https://cursor.com/docs/rules>
5. Model Context Protocol, "What is the Model Context Protocol (MCP)?", modelcontextprotocol.io, fetched December 14, 2026. <https://modelcontextprotocol.io/docs/getting-started/intro>
6. Joel Becker, Nate Rush, Beth Barnes, David Rein, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity", METR, July 10, 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
7. METR, "We are Changing our Developer Productivity Experiment Design", METR, February 24, 2026. <https://metr.org/blog/2026-02-24-uplift-update/>
8. Frederick P. Brooks Jr., *The Mythical Man-Month: Essays on Software Engineering*, Addison-Wesley, 1975.
9. Ryan J. Salva, "How are developers using AI? Inside our 2025 DORA report", Google, September 23, 2025. <https://blog.google/innovation-and-ai/technology/developers-tools/dora-report-2025/>
