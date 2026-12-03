# Decisions — outcome-record

Job: `temp_job_outcome-record`
Updated: 2026-12-03

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Scope and consent | closed | Build the outcome record for size cuts: optional `outcome` id on tasks, goal and success check kept with the slices, slices kept in order, re-check of remaining slices after Change/Drop; consent for `.agents/skills/**` and the task-format change | owner | Owner picked the go in the orchestrator's question tool (relayed 2026-12-03) and confirmed consent directly in this session's question tool. `.claude/rules/**` edits still need a yes via the orchestrator |
| D2 | Which cuts make an outcome | closed | Size cuts only (`loop-refine` step 8, `loop-plan` step 7); one-piece splits stay separate tasks | loop-refine | clear-winner: `one-piece.md` defines split pieces as outcomes the owner judges apart; linking them would undo the split. Rejected: tag every split |
| D3 | Where the outcome's goal lives | closed | One line at the top of each open slice's description (`Outcome: <goal> · Done when: <check>`), with the id in a new `outcome` field | loop-refine | clear-winner: the slices ride the cutting lap's PR, so the line reaches `main` exactly when the slices do and leaves with the last one; `DOC_DECISION_LOG.md` is a record agents never act on (its header), a lap brief leaves with its folder, and a new outcomes file needs a protected whitelist change. Rejected: decision-log row, new `documentation/outcomes/` file, structured `outcome` object |
| D4 | Outcome id | closed | The cutting lap's slug (kebab-case), also set on that lap's own task so its archive entry names the outcome | loop-refine | clear-winner: already unique per lap and kebab-case; no new id scheme |
| D5 | Re-check after Change or Drop | closed | Keep each remaining slice if it doesn't need what changed or was dropped, else re-scope it; ask the owner only if neither keeps the goal | loop-refine | clear-winner: same rule as the orchestrator's dropped-blocker re-check (orchestrator-parallel-laps D12). Rejected: ask every time; drop all remaining slices |
| D6 | Show the outcome on `/tasks` | closed | Not in this lap: the domain keeps the field, the page doesn't render it | loop-refine | reductive strategy; the orchestrator's go set owner test none unless `/tasks` shows something new. Deferred, not excluded |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-03 — D1 closed via owner (asked, relayed + direct)
- 2026-12-03 — D2–D6 closed via loop-refine (clear-winner)
