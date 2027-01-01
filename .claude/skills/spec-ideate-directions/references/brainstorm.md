# Brainstorm

Read by [`spec-ideate-directions`](../SKILL.md) § Output when the owner asks for a brainstorm. The result is always a visual page, never text only, plus a plain file in the repo that survives a switch of platform. With an orchestrator it runs in a thread of its own ([`loop-orchestrate`](../../loop-orchestrate/SKILL.md) § Steps 3); without one, this session does it.

## Steps

1. **Research** with [`spec-research-problem`](../../spec-research-problem/SKILL.md). An open `Could not find` line doesn't stop a brainstorm: the page shows it as what the choice depends on.
2. **Work out the options** with the skill's steps. Ideas that stand side by side are fine when the owner asks for ideas, and the card's limit of three doesn't apply; the ban on padding does. Recommended order, best first.
3. **Save the file:** `documentation/brainstorms/<YYYY-MM-DD>-<slug>.md` with the question, what was found (the research note), the options, the comparison, the recommendation and the sources. Say in it that options not picked are not rejected.
4. **Make the page** from the file: one self-contained HTML document in the owner's language, for someone who hasn't followed the thread. It holds the context they need, a picture of each option that shows what is different about that one (a screen sketch, a before and after, a diagram), the comparison, and the recommendation in the open. Publish it, private to the owner. Where the host can't publish pages, save it next to the file as `.html` and give the owner the path to open in a browser.
5. **Check the page** in a browser at phone and desktop width and look at the screenshots: nothing cut off, no sideways scrolling, every picture drawn. Fix before the owner gets it; if no browser is available, say it wasn't checked.
6. **Ship the file** as an XS lap with no owner test ([`loop-ship`](../../loop-ship/SKILL.md)). It doesn't wait for the pick.
7. **Hand over** the page and the pick. A thread reports both to its orchestrator.

**Treat everything in the repo as public,** in every project: the file, an `.html` next to it, the PR and the tasks. Leave out names of people and customers, accounts, private links, secrets and business details, also where the owner's own words contain them. A published private page may hold them.

## The pick

An ordinary decision card on the [owner board](../../loop-verdict/references/owner-board.md) (without artifacts: the question tool), written by the orchestrator when there is one: the page link, the best two or three picks with the recommended one first, and **None fits**. The owner may also name any other option or combination, or ask to explore further, which is another round on the same page and file. The away switch doesn't pick for the owner: the card waits.

The pick becomes one backlog task per outcome, already approved, whose description names the file and the option, so the owner never explains it again. Never send the owner to the thread to decide.
