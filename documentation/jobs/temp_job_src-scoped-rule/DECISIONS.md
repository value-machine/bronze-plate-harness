# Decisions — src-scoped-rule

Job: `temp_job_src-scoped-rule`
Updated: 2026-12-04

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Consent for protected files | closed | Owner approved laps 0–4 with the question tool in the thread's chat | owner | |
| D2 | Rule name and glob | closed | `.claude/rules/app-code.md`, `paths: ["src/**"]` | loop-plan | clear-winner: named for its role (guidance for application code), one glob on a directory (`code-style` § Naming F1, F6). Rejected: `src-rules.md` (names the location twice, not the role); one rule per topic (four files that always load together) |
| D3 | What stays always-on from the moved sections | closed | Import direction and "one feature = one bounded domain concept", in one paragraph that names the rule and says to read it before planning new `src/` files | loop-plan | clear-winner: a plan for new files may be written before any `src/` file is opened. Rejected: nothing (a plan could place files without the rule loaded); the full decision order (that is the 1 KB being moved) |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-04 — D1 closed (owner); D2, D3 closed via loop-plan (clear-winner)
