# Decisions — refine-alternatives-check

Job: `temp_job_refine-alternatives-check`
Updated: 2026-12-03

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | How to adopt "show alternatives" | closed | Enforce the existing rule: the ready check reads `DECISIONS.md` and fails a product, scope or visible-choice lock with no rejected alternative; the fork checklist names visible choices as owner-owned; no new asking reason | owner | Owner replied "Your recommendation. go." (2026-12-03 15:45) to the orchestrator's explainer, verified in its transcript. Rejected: always show visible choices (a new asking reason; parks under the away switch); show alternatives for every choice (the CE default) |
| D2 | Where the check lives | closed | In `ready-check.md` (step 9), as a fifth check | loop-refine | clear-winner: the ready check is the last gate before planning and already owns "fix in place or ask a gap"; a new step would renumber. Rejected: loop-check (too late, the build is done); a separate reference (a second whole-brief gate) |
| D3 | What a failing row needs | closed | Owner-owned first: a choice the owner owns is a tie for step 6; otherwise enumerate, and a dominant option is logged clear-winner with the rejected ones named | loop-refine | clear-winner: testing dominance first would let the D1 → D12 case pass again (the agent believed the static file dominated). Rejected: dominance first; always ask the owner on a failing row (asks about mechanism choices too); only log a warning (catches nothing) |
| D4 | Review fixes | closed | Ownership tested before dominance; owner-answered, no-product-forks, considered-not-built and mechanism rows pass; Tie clause grounded in "can't be derived" so it adds no asking reason; step 9 and the heading name the fifth check | loop-check | Independent review: 0 blockers, 8 warnings, all fixed. Rejected: leave step 9 listing four checks (stale)  |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-03 — D1 closed via owner (explainer, relayed by the orchestrator)
- 2026-12-03 — D2, D3 closed via loop-refine (clear-winner)
- 2026-12-03 — D4 closed via loop-check (review)
