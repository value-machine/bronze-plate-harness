# Brief — loop-refine: ready-for-planning check (from Compound Engineering)

Task: loop-refine: ready-for-planning check (from Compound Engineering) · Lap: temp_job_refine-ready-check · Harness: v0.44.0
Next ce-brainstorm piece, one per lap (compound-engineering-adoption D3). Orchestrated thread: the owner talks to the orchestrator; it owns task state (orchestrator-parallel-laps D3, D4).

## Problem
`loop-refine` hands `BRIEF.md` to `loop-plan` without checking the brief as a whole, so a placeholder, a contradiction between sections, a second outcome or a gap the planner would have to fill can reach planning unnoticed.

## Success check
After this lap, `loop-refine` step 9 starts with a ready check (complete, consistent, focused, usable by planning) on the written brief; a failure is fixed in place when the fix keeps settled intent, and a fix that would choose product behavior or scope is asked as one question before the restatement line.

## Owner test
none — a skill change; nothing shows in the app. Consent for the `.agents/skills/**` edits: given by the owner through the orchestrator (D1).

## In scope
- One new reference `loop-refine/references/ready-check.md`: the four checks, fix-in-place vs ask, what is not written into the brief.
- `loop-refine` step 9 (restate and hand off) runs it first; `Calls` row names it. No step renumbering (D2).
- One grader in `evals/sharp-request-no-questions/` for the check.
- #60 leftover (b): `references/one-piece.md` — after a split, retitle the top task to the chosen piece (D3).
- #60 leftover (a): copy the closed `feedback-hooks` decisions into `documentation/DOC_DECISION_LOG.md` (D4).

## Out of scope
- Will NOT do: other ce-brainstorm pieces (progress list, pressure test, showing alternatives) — later laps.
- Will NOT touch: `src/config/app-tasks.json` (the orchestrator archives the task), `loop-plan`, `.claude/rules/**`, the lap folders on `main` (the next catch-up removes them).

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `loop-refine` skill | Steps: 1 open lap → 2 read (ends with the one-piece check) → 3 bugs → 4 draft → 5 find questions → 6 ask → 7 check claims → 8 size → 9 restate and hand off to `loop-plan`; no whole-brief check before the hand-off | step 9's first sentence; `Calls` row | ride |
| `loop-refine/references/` | `brief-template.md` (sections Problem … Decisions), `claim-check.md`, `one-piece.md` (after a split the top task keeps its bundled title), `asking.md` | new `ready-check.md`; one line in `one-piece.md` | new + ride |
| `loop-refine/evals/` | `sharp-request-no-questions` has graders 01–05 (05 = claim check) | grader 06 | ride |
| Decision log | `documentation/DOC_DECISION_LOG.md` has no `## feedback-hooks` section; `documentation/jobs/temp_job_feedback-hooks/DECISIONS.md` holds its closed rows | new section, copied from that ledger | ride |

Overrun rule (skill-loop D51): a diff that touches a feature area **not** in this table stops the lap.

## Foundation signals
- none found in the touched files.
- Absorbed: none.

## Size
S — one new reference, two one-line skill edits, one grader, one log section.
Cut into laps: none.

## Decisions
`DECISIONS.md` D1–D5; no conflict with a recorded decision.
Claim check: 10 confirmed · 0 refuted · 0 unverifiable
