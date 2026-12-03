# Brief — loop-refine progress list and orchestrator retitle

Task: loop-refine: visible progress list (from Compound Engineering) + loop-orchestrate: retitle a thread's task when it reports a split · Lap: temp_job_refine-progress-retitle · Harness: v0.44.0
Two outcomes kept together by the owner (D1). Orchestrated thread: the owner talks to the orchestrator.

## Problem
(a) While Stop 1 runs, the owner can't see which refine step the agent is on. (b) When an orchestrated thread splits a bundled request, `one-piece.md` tells it to report the chosen piece's new title, but `loop-orchestrate` has no step that retitles the task, so the archive at Pass and the session title keep the bundled name.

## Success check
After this lap: (a) `loop-refine` step 1 creates a short task list of the refine steps in the host's task tool, ticks each off as it runs, marks skipped ones as skipped, and stays silent where the host has no task tool; (b) `loop-orchestrate` step 3 *Backlog* retitles a thread's task to the piece it chose when the thread reports a split, and *Set* renames the session to match.

## Owner test
none — skill changes; nothing shows in the app. Consent for the loop-refine and loop-orchestrate edits: given by the owner through the orchestrator (D1).

## In scope
- (a) New `loop-refine/references/progress-list.md`; step 1 names it.
- (b) One clause in `loop-orchestrate` SKILL.md step 3 *Backlog*.
- Archive both backlog tasks in the ship commit.

## Out of scope
- Will NOT do: progress lists in other loop skills; the two asking-rule pieces (pressure test, showing alternatives).
- Will NOT touch: `.claude/rules/**`, any `.agents/skills/**` outside loop-refine and loop-orchestrate.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `loop-refine` | Step 1 opens the lap (branch, lap folder, read the task); no step shows the owner progress; steps 2–9 run silently until the restatement line | step 1; new reference | new reference + ride |
| `loop-refine/references/one-piece.md` | After a split, an orchestrated thread reports the new title to the orchestrator instead of retitling the task itself | unchanged; the orchestrator side is the hook | ride |
| `loop-orchestrate` | Step 3 *Backlog* writes the split, slice and re-check tasks a thread reports; *Set* titles a working thread with its task's backlog title; nothing retitles the thread's own task | step 3 *Backlog* | ride |
| Backlog | Both tasks are in `src/config/app-tasks.json` | ship commit archives them | ride |

Overrun rule (skill-loop D51): a diff that touches a feature area **not** in this table stops the lap.

## Foundation signals
- none found in the touched files.
- Absorbed: none.

## Size
XS — one new short reference and two one-clause edits.
Cut into laps: none.

## Decisions
`DECISIONS.md` D1–D4; no conflict with a recorded decision.
Claim check: 7 confirmed · 0 refuted · 0 unverifiable
