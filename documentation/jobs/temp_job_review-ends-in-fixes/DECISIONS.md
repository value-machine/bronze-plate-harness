# Decisions — review-ends-in-fixes

Job: `temp_job_review-ends-in-fixes`
Updated: 2026-12-03

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Gate mode vs skill-loop D57 ("a resulting repo change becomes a backlog task") | closed | Gate mode applies unambiguous XS fixes in the same turn; the rest become tasks | loop-refine | Owner pick "Reviews end in fixes" in the orchestrator chat. Amends D57 for `loop-check` gate only; `spec-*` skills keep D57. Alternatives: all findings → tasks (today's D57 reading; rejected: the Bob case); apply all fixes (rejected: larger fixes need a lap). |
| D2 | What counts as an "unambiguous XS fix" | closed | One obvious fix (no choice per `agent-behavior` § When to ask) that fits XS in `complexity-rubric.md` | loop-refine | clear-winner: reuses existing definitions instead of a new threshold. Alternative: a line-count cap (rejected: new number to maintain). |
| D3 | Where gate-mode tasks go | closed | `src/config/app-tasks.json`; in an orchestrator thread, rows reported to the orchestrator | loop-refine | clear-winner: matches loop-orchestrate thread rule. Alternative: list in the report only (rejected: the stale-advice problem). |
| D4 | Gate-mode subagent set | closed | Only the rules the diff touches, always `code-style` | loop-refine | Owner task text. Alternative: today's fixed trio (rejected: spends subagents on untouched rules). |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-03 — D1 closed via loop-refine (owner pick, orchestrator chat)
- 2026-12-03 — D2, D3 closed via loop-refine (clear-winner)
- 2026-12-03 — D4 closed via loop-refine (owner task text)
