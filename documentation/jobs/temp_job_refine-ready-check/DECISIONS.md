# Decisions — refine-ready-check

Job: `temp_job_refine-ready-check`
Updated: 2026-12-03

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Scope and consent | closed | Build the ready-for-planning check, fold in #60's two leftovers, close #60 as superseded by #62; consent for `.agents/skills/**` edits | owner | Owner picked "Ready check + tidy #60 (Recommended)" in the orchestrator's question tool (2026-12-03), relayed by the orchestrator; verified in the orchestrator's transcript. `.claude/rules/**` edits still need a yes |
| D2 | Where in loop-refine | closed | First sentence of step 9 (restate and hand off), not a new step | loop-refine | clear-winner: it must run after sizing (a size cut changes scope) and before the hand-off, which is step 9; a new step would renumber steps again (refine-one-piece-check needed four files of renumbering). Rejected: new step 9 |
| D3 | Retitle after a split | closed | `one-piece.md`: after the answer, retitle the top task to the chosen piece (under the orchestrator, the orchestrator does it) | loop-refine | #60 review finding: the archive entry at Pass otherwise names outcomes that didn't land |
| D4 | feedback-hooks decisions | closed | Copy its closed rows into `DOC_DECISION_LOG.md` now; leave the folder for the next catch-up | loop-refine | the #49 ship commit never copied them; a catch-up deleting the folder first would lose them |
| D5 | A fix that would choose behavior or scope | closed | Asked like step 6 asks a gap, under the same rules (one question, away switch included) | loop-refine | clear-winner: one home for asking rules (`asking.md`, `agent-behavior` § When to ask); CE's "ask one targeted question" maps onto it. Rejected: a separate asking rule for the ready check |
| D6 | Orchestrator side of the retitle | closed | Follow-up task for the orchestrator to write: `loop-orchestrate` step 3 Backlog retitles a thread's task when it reports a split (Set then renames the session) | loop-check | review finding; `loop-orchestrate` is outside this lap's edges and threads don't edit `app-tasks.json` |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-03 — D1 closed via owner (asked by the orchestrator)
- 2026-12-03 — D2–D5 closed via loop-refine (clear-winner)
- 2026-12-03 — D6 closed via loop-check (review finding → follow-up task)
