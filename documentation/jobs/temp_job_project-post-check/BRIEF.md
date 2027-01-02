# Brief — Project post 2/3: each new piece of work checks for a template update

Task: Project post 2/3: each new piece of work checks for a template update · Lap: temp_job_project-post-check · Harness: v0.44.0 · Outcome: `project-post`, slice 2 of 3

## Problem
A project can take over template changes since slice 1, but only when its owner says so, so projects whose owner forgets keep drifting.

## Research

```text
Research: where a project notices a newer template (2027-01-02)
Rung reached: 2, on top of the brainstorm (documentation/brainstorms/2027-01-01-project-post.md)
Kind: change (the owner picked Down 2)
The thing: the loop stages every lap passes, and template-update.md
Today's route: the owner says "update the harness"
What exists: template-update.md; loop-ship step 5 (a pull request with an open consent waits as a draft)
Looked at: router, loop-backlog, loop-refine, loop-ship, loop-verdict, loop-orchestrate
Not looked at: projects other than A and C
Assumptions: none
Could not find: none
```

- A direct request skips the ranking steps of `loop-backlog`, and orchestrated laps start at `loop-refine`, so of the stages that touch the owner's work list or the default branch only `loop-refine` (start) and `loop-ship` (landing) see every lap. Plan, build and check see it too, but halfway.
- Sequential direct requests may never return to `loop-backlog`, so a task or promise made at the start of a lap can be put off every time.

## Success check
In a project whose owner only asks for app work, an agent that lands that work finds the newer template, makes the update as its own pull request and keeps the project's own changes; the same check right after it is silent, and after a no it stays silent for that template commit.

## Owner test
none — skills only; nothing shows in the app

## In scope
- One check in `loop-ship` step 8, described in `template-update.md`: one `git ls-remote`, and the cases in which it says nothing.
- The update as the next lap, with its pull request as a draft until the owner answers.
- Three answers (take it, skip this one, stop following) and where a no is remembered.
- A project too far apart: one backlog task instead of an update.
- § Shared files: a failing check never changes what users notice without saying so, and the preferences page arrives empty.
- README § Getting later improvements: what happens by itself after the first update, and that the update waits as a draft.

## Out of scope
- Will NOT do: a script, hook, service or scheduled workflow — excluded
- Will NOT do: collecting fixes from projects — deferred (slice 3)
- Will NOT do: a standing yes — excluded
- Will NOT do: give the check to projects that never updated — excluded; their first update brings it
- Will NOT touch: the merge itself (steps 1–4 of `template-update.md`), any other repo

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| Harness intake (`template-update.md`) | the owner asks → merge → yes → pull request | new section, steps 5, 7 and 8 | ride |
| `loop-ship` | merge → live check → handoff (step 8) | step 8 | ride |
| README § Getting later improvements | says nothing is committed or sent before the yes | that paragraph | ride |
| `loop-orchestrate` | the orchestrator lands each thread's PR by `loop-ship` step 7 | step 4, one sentence | ride |

## Foundation signals
- none

## Size
S — one procedure and two callers, skills only.

## Decisions
DECISIONS.md rows D1–D10.
Claim check: 8 confirmed · 1 refuted (corrected) · 0 unverifiable

## Plan
Acceptance test (manual, throwaway copies only): fresh agents in copies of A and C, with a local stand-in for the template.
1. Protected edits as one script (exact-match replacements, deleted after use) — gate: clean run on a scratch copy; validate:skills, validate:docs, validate:structure, mirror check, harness_scan.
2. README paragraph — gate: format, docs.
3. A: a landed lap leads to the check by itself; a no is recorded; the next check is silent; a newer commit within a week is silent, after a week due again. C: no recorded commit, own changes kept, second check silent — gate: each project's own checks.

## Result
| Trial (throwaway copies, local stand-in for the template) | Outcome |
|---|---|
| A: a landed lap, agent not told about updates | found the update through `loop-ship` step 8, prepared it as a draft, own rule line kept, asked once |
| A: the answer is "skip this one" | the prepared change to `main` is three lines in `package.json` (`skipped`, `answered`); stopped before the commit, so landing it was not tried |
| C: no recorded commit, own changes, 75 template commits behind | starting point found exactly; 8 files collided; own changes kept; its own checks green; asked once |
| C: the check on the updated branch | the recorded commit is the newest: silent |
| A again, after D9 and D10 | the same three checks failed and were fixed; anonymous sign-in and its open decision untouched; the preferences page arrived empty; all checks green |
| 16 states read by a fresh agent (no, offline, under a week, open draft, too far apart, the template itself, …) | each gave the intended answer; five unclear sentences corrected after it |

Not tried: real GitHub pull requests, a run under `loop-orchestrate`, Models A and B.
