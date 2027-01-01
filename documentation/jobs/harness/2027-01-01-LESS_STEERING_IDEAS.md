# Less steering: brainstorm results — 2027-01-01

Question from the owner: what else lets the person building an app steer less, so they can work at a higher level of abstraction? Harness at commit `33b6f12` (v0.44.0). This file is the repo copy of a visual page made in a brainstorm thread. Lap counts, effect and effort are estimates.

**Owner's pick (chat, 2027-01-01):** "Start with Card guard, Approve once and Memory". The step 2 ideas come back to the owner afterwards. Ideas not picked yet are not rejected. Approve once was dropped the same day (`DOC_DECISION_LOG.md` § approve-once).

## Why the owner had to step in

Eight kinds of moments reported by the orchestrator, grouped by cause:

| Cause | Kinds | Examples | Ideas |
|---|---|---|---|
| The agent forgets what the owner likes | 3 | options must be tappable; nobody clicks in GitHub; brainstorms must be visual | Memory |
| Projects can't talk to each other | 2 | advice carried by hand between projects; fixes must reach the copies too | Project post |
| It needs a yes it already has, or could do without | 2 | protected files approved twice; "may I merge?" holding up work | Approve once |
| It doesn't see its own result | 1 | a card that asked for an answer and showed no choices | Card guard, Tester, Undo |
| It waits for the next instruction | 0 | found in the written process, not in the reported moments | Heartbeat, Goals |

## The ideas, in recommended order

The checks come before the freedom: an agent that runs longer without checking itself only makes mistakes for longer.

| # | Idea | What it does | Laps | Main risk | How we would know |
|---|---|---|---|---|---|
| 1 | Card guard | A question card is checked before the owner sees it | 1 | Existing boards must get the fix too | Ten broken cards, none reaches the owner |
| 2 | Approve once | One yes covers a whole job within limits: these files, this purpose, until done | 1–2 | Too wide a yes lets the agent loosen its own rules; the platform's safety check may still ask | Approvals per job, target one |
| 3 | Memory | The second time a correction is given, it is proposed as a standing preference | 2 | A one-time remark becomes a rule, so the owner confirms each one and can delete it | Corrections given for the second time should fall |
| 4 | Project post | Problems travel up to the template and fixes travel down to the projects | 3 | Private details leak upward; a bad fix spreads | Documents carried by hand; days until a fix is everywhere |
| 5 | Tester | A second agent, not the builder, uses the app and shows pictures | 2–3 | Time and cost per lap; judges "does it work", not "do I like it" | Faults the owner finds that the tester missed |
| 6 | Undo | Watches for new errors after going live and puts the old version back | 3 | Stored data can't simply be undone; few visitors give few signals | Break something on purpose and time it |
| 7 | Heartbeat | Wakes at set times, handles answers, repairs failed checks, starts the next approved task | 2 | Uses paid capacity while the owner is away; needs a limit | Hours between an approval and the start of work |
| 8 | Goals | The owner approves an outcome; the agent picks and orders the tasks | ~4 | A vague goal gives a lot of wrong work | Owner decisions per finished goal |

Approve once and Goals each take over a decision the owner may want to keep.

## What stays the owner's

What the app is for and for whom; spending money or adding an outside service; deleting or reshaping stored data and who may see it; going against an earlier decision.

## Sources

Vendor results are the vendors' own claims.

- [Claude Code auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode), [Measuring agent autonomy](https://www.anthropic.com/research/measuring-agent-autonomy), [Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps) (Anthropic)
- [Harness engineering](https://openai.com/index/harness-engineering/) (OpenAI), [Harness engineering](https://martinfowler.com/articles/harness-engineering.html) (martinfowler.com)
- [Copilot memory](https://docs.github.com/en/copilot/concepts/agents/copilot-memory) (GitHub), [Template update propagation](https://azure.github.io/osdu-spi/adr/012-template-update-propagation-strategy) (Microsoft OSDU), [Testing and recordings](https://docs.devin.ai/work-with-devin/testing-and-recordings) (Devin), [Guarded rollouts](https://launchdarkly.com/docs/home/releases/guarded-rollouts) (LaunchDarkly)

## Not verified

- Whether a yes given in advance satisfies Claude's auto-mode safety check (Approve once depends on it).
- Whether a scheduled wake-up may start new sessions (Heartbeat depends on it).
