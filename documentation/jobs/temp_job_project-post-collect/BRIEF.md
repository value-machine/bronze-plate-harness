# Brief — Project post 3/3: the template collects fixes from projects

Task: Project post 3/3: the template collects fixes from projects · Lap: temp_job_project-post-collect · Harness: v0.44.0 · Outcome: `project-post`, slice 3 of 3

## Problem
A fix made in one project reaches the template only when the owner carries it, so the same bug is solved several times and template tasks stay open after a project has solved them.

## Research

```text
Research: how the template finds fixes in projects (2027-01-02)
Rung reached: 2, on top of the brainstorm (documentation/brainstorms/2027-01-01-project-post.md)
Kind: change (the owner picked Up 1)
The thing: template-update.md, its check after each lap, the task list and its archive
Today's route: the owner carries it
What exists: the check in loop-ship step 8 and loop-orchestrate step 4, silent in the template; step 2 finds the template commit a project came from; step 3 lists the shared files
Looked at: four projects, read-only
Not looked at: the other projects
Assumptions: none
Could not find: none
```

## Success check
In the template, an agent that lands a lap looks at what the readable projects changed in the shared files and asks one question with the useful finds; right after it the check is silent, and a declined find is not proposed again.

## Owner test
none — skills only; nothing shows in the app

## In scope
- `template-update.md`: in the template the check after each lap becomes the look at the projects (one section).
- `meta-intake-harness/SKILL.md`: names it, with one trigger phrase and the owner stop.
- README § Getting later improvements: one short paragraph.

## Out of scope
- Will NOT do: a script, service, schedule or new file — excluded
- Will NOT do: a list of projects in the repo — excluded
- Will NOT do: projects reporting to the template (Up 2) — not picked
- Will NOT touch: any project; `loop-ship` and `loop-orchestrate` (they already call the check)

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| Harness intake (`template-update.md`) | a lap lands → check → silent in the template | § Check after each lap | ride |
| Task list (`src/config/app-tasks*.json`) | `loop-ship` archives landed tasks | one archive entry per look | ride |
| README § Getting later improvements | describes the way down only | that section | ride |

## Foundation signals
- none

## Size
S — one section in one reference file; both callers stay unchanged.

## Decisions
DECISIONS.md rows D1–D9.

## Plan
Acceptance test (manual): one real look over four projects, then fresh agents on scratch copies with the edits applied.
1. Protected edits as one script (exact-match replacements, deleted after use) — gate: clean run on a scratch copy; validate:skills, validate:docs, validate:structure, mirror check.
2. README paragraph — gate: docs.
3. Fresh agents: a landed lap leads to the look; right after a look it is silent; a week later a declined find stays away; only the template readable: silent.

## Result
| Trial (read-only; fresh agents on scratch copies with the edits applied) | Outcome |
|---|---|
| A landed lap in the template, agent not told about the look, four projects readable | found the look through `loop-ship` step 8, traced each project to its template commit, asked one question; its finds match a separate look by hand |
| A look the day before | silent, no project read |
| A look three weeks earlier that declined two finds | one question; the declined find of that project left out |
| Only the template readable · a project without new commits · an earlier look in the same session found nothing | silent |
| A project (`origin` is not the template), also one made from someone's own template | the update check, never the look |

Not tried: landing an answer, a run under `loop-orchestrate`, private projects. The first trial ran on the text before the limit of five finds and the security line.
Claim check: no separate subagent; the two trial agents walked the same path (loop-ship step 8 → check → look) and confirmed the edges.
