# Brief — Outcome record for size-cut laps

Task: Outcome record: keep one outcome's goal across its size-cut laps · Lap: temp_job_outcome-record · Harness: v0.44.0
Orchestrated thread: the owner talks to the orchestrator; it owns task state and merges (orchestrator-parallel-laps D3, D4). Origin: the Compound Engineering comparison (one outcome that needs several Pass / Change / Drop verdicts).

## Problem
When `loop-refine` step 8 (or `loop-plan` step 7) cuts work larger than M into laps, the follow-up laps become plain backlog tasks: nothing ties them to one outcome, its goal and success check stay in the first lap's `BRIEF.md` (a `temp_job_` file that leaves with the lap), `loop-backlog` may rank a later slice above an earlier one, and a Change or Drop on one slice never re-checks the slices still to come.

## Success check
After this lap, a size cut writes each follow-up slice as a backlog task carrying the same `outcome` id and the outcome's goal and done-when line; the `/tasks` domain parses, archives and restores such tasks without losing the id; `loop-backlog` keeps one outcome's open slices in cut order; and `loop-verdict` re-checks the remaining slices after a Change or Drop and checks the outcome's done-when when its last slice passes.

## Owner test
none — skill changes plus a task-format field the `/tasks` page parses but does not show; nothing new to see in the app. Consent for the `.agents/skills/**` edits and the task-format change: given by the owner directly in this session's chat and relayed by the orchestrator (D1).

## In scope
- New reference `loop-refine/references/outcome-slices.md`, the one home for: when a cut makes an outcome, the id, the outcome line on each slice, slice order, the re-check after a verdict, and when the outcome is done.
- `loop-refine` step 8 and `Calls` row; `loop-plan` step 7 (its size cut) point to it; `brief-template.md` § Size `Cut into laps:` line names the outcome id.
- `loop-backlog` step 4 (rank): open slices of one outcome keep their order and a slice starts only after the previous one has landed.
- `loop-verdict` steps 3–5: Change or Drop on a slice → re-check the remaining slices; Pass on the last slice → check the outcome's done-when.
- `/tasks` domain: optional `outcome` field (kebab-case string) on `AppTask`, parsed for active and archive files and kept on complete and restore; tests; feature README schema line.

## Out of scope
- Will NOT do: show the outcome on the `/tasks` page (no UI change) — deferred; an outcome record for one-piece splits (separate outcomes stay unlinked, `one-piece.md`) — excluded; a separate outcomes file or registry — excluded (D3).
- Will NOT touch: `loop-orchestrate` beyond one clause in step 3 Backlog (absorbed at plan review, A3), `.claude/rules/**`, `src/config/app-tasks.json` content (the orchestrator archives this lap's task), `DOC_DECISION_LOG.md` meaning (it stays a record, not guidance).

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `loop-refine` skill + references | Step 8 sizes XS/S/M; larger work is cut, this lap takes the first slice and the rest become backlog tasks right after the top task (skill-loop D44); `brief-template.md` § Size has `Cut into laps: <none \| follow-up task titles>`; `one-piece.md` separates different outcomes and sends a chain to step 8 | step 8 sentence, `Calls` row, new `outcome-slices.md`, template line | ride + new reference |
| `loop-plan` skill | Step 7: a plan that grows past M cuts the extra into follow-up backlog tasks (skill-loop D51) | step 7 sentence | ride |
| `loop-backlog` skill | Step 4 ranks blockers first, then value per size; follow-up laps "rank like any other task" (4.3) | step 4.3 | ride |
| `loop-verdict` skill | Step 4 Change: lessons, feedback as top task on the same PR; step 5 Drop: close PR, archive the task with `dropped:` on the default branch; step 3 Pass: merge; no step looks at other tasks of the same outcome | steps 3.3, 4, 5 | ride |
| `loop-orchestrate` skill | Step 2: threads leave `app-tasks.json` alone and report; step 3 Backlog: the orchestrator reorders and writes tasks; held threads refine and plan before their blocker lands | step 3 Backlog clause | ride — absorbed at plan review (A3) |
| `tasks` feature (`src/features/tasks/`) | `appTasksDomain.ts` accepts only `title`, `description`, `status` (unknown key throws); `readTaskFields`, `completeActiveTaskAtIndex` and `restoreFromArchiveDisplayIndex` rebuild tasks from those three fields; `AppTask` in `types/appTask.types.ts` has those three; README documents the files | `TASK_KEYS`, `readTaskFields`, complete/restore, `AppTask`, README | ride |

Overrun rule (skill-loop D51): a diff that touches a feature area **not** in this table stops the lap.

## Foundation signals
- none found in the touched files.
- Absorbed: none.

## Size
M — six areas touched (five skills, one with a single clause, and one app feature with tests), one new reference.
Cut into laps: none.

## Decisions
`DECISIONS.md` D1–D6; no conflict with a recorded decision (D3 keeps `DOC_DECISION_LOG.md` a record).
Claim check: 13 confirmed · 0 refuted · 0 unverifiable
