---
title: "How to Be a -100x Engineer With an AI Agent"
slug: how-to-be-a-minus-100x-engineer-with-an-ai-agent
---

- **Output got cheap; ownership didn't.** High-AI-adoption teams merged 98% more PRs and review time grew 91%, while tasks completed rose 21%. AI adoption also came with 154% larger PRs and 9% more bugs per developer.
- **The code moves:** no `CLAUDE.md` / `AGENTS.md` / project rules, never learn the craft, let the agent grade its own homework (and retry the flaky tests), giant "small refactor" PRs, one-line tickets that change hourly, output-slide metrics, agents on late projects, production keys and no shared context.
- **The message moves:** MCP reads Jira and Slack and posts the reply; nobody reads either end. Example: 10 posts a day of 600 words to 40 readers is about 100 team hours a week. Filter with three questions: what did you do, why, and what was the value?
- **Perception is unreliable.** In one 2025 trial, developers were 19% slower with AI tools and still believed they were 20% faster.

To be a +1x engineer instead:

1. Commit a short rules map (`CLAUDE.md`, `AGENTS.md`, or project rules) with build commands, conventions and always/never.
2. Keep coding standards in the repo. Move repeated chat corrections into the rules file.
3. Keep the fundamentals yours so you can catch a confident wrong answer.
4. Read the ticket yourself. A human approves acceptance criteria before the agent starts.
5. Write the acceptance test from the criteria; the agent can't edit it. Keep retries low.
6. Split the work so each PR can be reviewed in one sitting, and budget the review queue.
7. Keep an independent check. Coverage is not a reason to drop QA.
8. Post the three questions yourself (what / why / value). Ask the agent to shorten your message.
9. Sandbox the agent: staging credentials, permission prompts on. MCP read by default; posting granted on purpose.
10. Measure lead time, change failure rate and review time, never lines, PR count or token spend.
11. When late, cut scope before adding anything that writes more code.
