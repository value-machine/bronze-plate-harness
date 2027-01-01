# Project post: brainstorm results (2027-01-01)

**Question.** How do improvements in this template reach the projects made from it, and how do problems found in those projects reach the template, without the owner carrying them by hand?

Follow-up to idea 4 in [`2027-01-01-LESS_STEERING_IDEAS.md`](../jobs/harness/2027-01-01-LESS_STEERING_IDEAS.md). Template at commit `5a3088a` (v0.44.0 plus 81 commits). Lap counts are estimates. Options not picked are not rejected. Projects are named by letter because this repo is public.

## What was found

```text
Research: project post (2027-01-01)
Rung reached: 4, because the owner asked for a brainstorm on something the template doesn't have
Kind: problem
The thing: shared files (rules, skills, scripts, hooks, CI) that each project gets as a copy
Today's route: the owner asks a project's agent to update, or carries a guide between projects
What exists: see "What exists already"
Cause or need: a copy doesn't know which template version it came from, and nobody is told to look
Looked at: 14 projects with a harness, read-only; template history; copier, cruft, Renovate, template-sync, plugin and skill-installer docs
Not looked at: one project (left out on purpose); five older private copies seen only in search results
Assumptions: text merges say how hard an update is; no project's tests were run on a merged result
Could not find: who started project E's four updates (owner request or agent); whether Claude's safety check lets an agent change rule files on a standing yes
```

### The projects

Text merge of the template's latest shared files into each project, starting from the template commit each project resembles most. Only skills, rules, hooks, scripts, workflows and the two entry files were measured. "Needs judgement" counts files where both sides changed the same lines.

| Project | Template commits behind | Needs judgement | Own changes |
|---|---|---|---|
| A | 65 | 0 files | none |
| B | 81 | 0 files | none |
| E | 10 | 1 file | few; has taken over four template updates |
| C | 68 | 5 files | few |
| D | other starting template | 7 files | many own files |
| F | 7 | 13 files | new; has its own version of a template change from the same day |
| G | 63 | 41 files | many |
| H | 70 | 52 files | many |
| I | about 70, weak match | 65 files | so many that it is nearly its own harness |

Five more projects carry an older generation from before the skill loop. They share too little for an update; replacing the harness would be the route, and only if the project is still worked on.

- **A plain `git merge` can't work.** The five copies checked (A, B, C, F, G) share no commit with the template: "Use this template" starts a new history.
- **The version number misleads.** Copies inherit the template's number and then count on by themselves. Two say 0.45.0 while the template is at 0.44.0.
- **The template has not released since 2026-10-26** and has 81 commits since. An update that waits for releases would deliver nothing.

### Three fixes that did not travel

| Fix | Made in a project | In the template |
|---|---|---|
| Release run fails when there is no release PR | 2026-11-16 (G); again 2026-12-30 (F) | 2026-12-30, 44 days after the first. Still missing in A, B, C and E |
| Feedback hooks for Cursor | 2026-11-14 (G) | Still an open task |
| Loop skills use the built-in review skills | 2026-11-14 (G) | Still an open task |

### What exists already

- **Project E already does it by hand.** Four updates between 2026-11-19 and 2026-12-27, each one a 3-way patch whose commit title names the template commit. Together they took over dozens of template changes; the two whose notes mention conflicts had one each, and the project's own edits stayed. Nothing tells other projects to do the same.
- `meta-write-adoption-guide` and `meta-intake-harness` move a change as a written guide through an inbox. That fits a stranger's harness, but each guide is written and dropped in by hand.
- The owner-board page compares its version with the default branch and replaces itself. It is the same idea inside one repo.
- Lessons are already tagged `harness` when other projects could use them; nobody collects the tags.
- The README names a different repo as the place to fetch updates from, and its `git fetch` stops before the part that is hard.

## Why-chain

1. The owner carries documents between projects (reported in the less-steering brainstorm).
2. ← The project's agent never looks for updates (no instruction exists), and the template's agent never looks at projects.
3. ← A copy doesn't record which template commit it has, so each update starts with detective work.
4. ← Every project holds its own full copy of the shared files.

## Down: improvements reach the projects

| | 0 Do nothing | 1 Update when asked | 2 Update when work starts | 3 Nightly robot | 4 One shared package |
|---|---|---|---|---|---|
| **How** | As now | Each copy records its template commit; one written procedure, from project E | Option 1, and each new piece of work first checks for a newer template | A scheduled GitHub workflow opens a pull request | Projects stop holding copies |
| **Owner does** | Notices, asks, explains | Says "update the harness" in each project | Nothing, or one tap per update (see Decision) | Allows it once in GitHub settings, then deals with stuck updates | Moves every project over |
| **Project's own changes** | Stay | Stay; the agent combines both where they collide | Same | Stay, but a collision has no agent to solve it | Must move to separate files |
| **Without Claude** | Yes | Yes: git and a text instruction | Yes | Yes, on GitHub | Partly: a Claude plugin ships skills and hooks but not `CLAUDE.md`; skill installers ship only skills |
| **Stranger's copy** | Yes | Yes | Yes, after asking once | Settings needed | Yes |
| **Goes wrong when** | Every copy drifts further | Nobody says the sentence | A bad template fix reaches active projects | The workflow is off, or changes workflow files | Every project depends on one release |
| **Laps** | 0 | 1 | 2 in total | 2–3 | 4 or more |

**Do nothing, honestly.** Nothing breaks. Project E shows that one sentence to an agent is enough. The cost is remembering: of the nine measured projects one updates regularly, four still miss a fix made on 2026-11-16, and every week adds overlap to sort out.

**Option 2 in steps.** At the start of a lap the agent compares the recorded commit with the template (one read, no service). If the template is newer, it makes the update as its own pull request before the requested work, combines collisions, lets the project's own checks judge it, and records the new commit. A project nobody works on is left alone. Undo is reverting one pull request.

**Option 3 is not advised.** By default, GitHub doesn't let workflows open pull requests in a new personal repo; an owner has to click that setting. Scheduled workflows in public repos stop after 60 days without activity.

## Up: problems reach the template

| | 0 Do nothing | 1 Template collects | 2 Project reports |
|---|---|---|---|
| **How** | As now | When template work starts, the agent reads what the owner's projects changed in shared files and proposes what others could use | The project's agent opens a public issue on the template |
| **Owner does** | Carries it | Says yes or no to a proposed rule change, as now | Same, and checks what goes public |
| **Private details** | Safe | Read in a private session; only a general fix is written publicly | One careless text is public at once |
| **Without Claude** | Yes | Yes, where the agent can read the owner's repos | Yes, with a GitHub account |
| **Stranger's copy** | Can open an issue | Not covered; can open an issue | Covered |
| **Goes wrong when** | The same bug is fixed several times | The agent proposes something only one app needs | Leaks; noise |
| **Laps** | 0 | 1 | 1–2 |

The template can't store the list of projects, because the repo is public. The agent finds them by their files each time, and the repo keeps only the date of the last look.

## Recommendation

1. **Down 2 and Up 1 together, 3 laps.** Improvements arrive when work starts, and fixes come back without documents in between. Build the down direction first: it has value without the other.
2. **Down 2 alone, 2 laps.** Projects stay current; the same bug may still be fixed twice.
3. **Down 1 alone, 1 lap.** The least to build and maintain. The owner still has to remember each project.

Projects G, H and I each need one catch-up first, about a lap per project. Do that when the project is next worked on. For I, not connecting it is a fair choice.

## Decision that comes with Down 2

An update changes protected files, and the rules ask for the owner's yes each time. Two ways:

- **One tap per update** on the project's owner board. No rule changes.
- **Template updates count as approved**, a narrow exception next to the one for system skills. Less to do, but a bad or hijacked template then changes a project's rules without a look. A stranger's copy should always ask first.

Advice: start with one tap. § approve-once in the decision log shows that Claude Code may not accept a wider yes; test that before building on it.

## Found along the way

- The repo has no licence file. Without one, others have no clear permission to reuse it, which conflicts with a template meant for everyone.
- The README's update instructions name a different repo and don't work for a copy made with "Use this template".

## Sources

- [Copier: updating a project](https://copier.readthedocs.io/en/stable/updating/): recorded answers plus template tags; collisions are marked in the file
- [Cruft](https://cruft.github.io/cruft/): records the template commit, makes a 3-way patch, and can link an existing project afterwards. Closest to Down 1
- [Microsoft OSDU, template update propagation](https://azure.github.io/osdu-spi/adr/012-template-update-propagation-strategy): each copy pulls and records a commit; pushing from the template was rejected because it needs write access everywhere, and manual updates because they rely on remembering
- [Renovate: Copier](https://docs.renovatebot.com/modules/manager/copier/), [actions-template-sync](https://github.com/AndreasAugustin/actions-template-sync)
- GitHub: [repo from a template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template), [Actions settings](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository), [scheduled workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)
- [Claude Code plugin components](https://code.claude.com/docs/en/plugins/components.md), [skills installer](https://github.com/vercel-labs/skills) (its docs don't say whether an update overwrites local edits)
