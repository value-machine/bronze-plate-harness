# Decisions — refine-intake-check

Job: `temp_job_refine-intake-check`
Updated: 2026-12-03

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Design and consent | closed | Intake check in loop-refine (`references/intake-check.md`, linked from step 2): three request states judged from wording and context, silent answers for states 2–3, unknowns written as `unknown`, results in the brief, no new owner questions, asking rule unchanged; loop-refine edits approved | owner | Owner answered "Yes, build it (Recommended)" in the orchestrator's session (2026-12-03 14:07), verified in its transcript; design relayed by the orchestrator. Rejected: show it on the explainer page first; not now |
| D2 | Where in step 2 | closed | After reading, alongside the one-piece check, before drafting | loop-refine | clear-winner: the answers shape Problem and In scope, which step 4 drafts; CE runs its pressure test in Phase 1.2 before approaches for the same reason |
| D3 | Gaps from states 2–3 | closed | An answer that would choose product behavior or scope that nothing settles is a gap, handled as step 6 handles gaps (stop list, asking.md) | loop-refine | owner design; keeps one asking rule |
| D4 | Brief shape | closed | One `Evidence / Workaround:` line under § Problem, only for states 2–3; state 1 briefs unchanged | loop-refine | owner design; keeps decided-change briefs as lean as today |
| D5 | Review fixes | closed | Eval fixture uses a problem the app really has (no search or filter on the task list); the template line is marked deletable for decided changes and ready-check accepts its absence; a named screen or behavior counts as decided and a named solution is never shrunk; Evidence only for outside signals; Calls row runs the check for every request | loop-check | Independent review: 1 blocker (eval fixture described a problem the app doesn't have), 5 warnings; all fixed. Archive in the ship commit stays: the orchestrator asked for it |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-03 — D1 closed via owner (asked by the orchestrator)
- 2026-12-03 — D2–D4 closed via loop-refine (clear-winner / owner design)
- 2026-12-03 — D5 closed via loop-check (review)
