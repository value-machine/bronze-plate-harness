# Brief — lighter check, ship and board references

Task: orchestrator request (harness simplification run, lap 9) · Lap: temp_job_check-ship-board · Harness: v0.44.0

## Problem
`loop-check` reads a generic UI rubric scored out of 170 and returns findings through a JSON schema and a grouped report format; the board procedure pulls 13 KB of copy-as-is HTML into context on every read; the router's tie-breaks restate each skill's own "not for"; `concurrency.md` carries a block pasted from another skill.
Evidence / Workaround: harness simplification audit at `932caeb`; #76 (one small review started four agents and used about 1.3M tokens) · workaround: none.

## Success check
Check depth by size (#76) and reviews ending in fixes (#78) work as before; each rule reviewer gets one rule plus the diff and returns short findings; no score, report skeleton or fixed agent count is left in the check references; reading the board procedure no longer loads the page template; an independent read-only check finds no repo-specific instruction lost.

## Owner test
none — skill text only.

## In scope
- `loop-check/SKILL.md` (pointers, summary line), `references/component-lens.md`, `references/rule-audit.md`; one grader.
- `loop-plan/references/plan-review.md` (fan-out rows).
- `loop-orchestrate/references/test-board.md` → page template into `test-board-page.md`.
- `router/references/tiebreaks.md`; `loop-ship/references/concurrency.md`.
- Two pointers that assumed pairwise tie-breaks (`meta-write-skill/references/authoring.md`, `meta-audit-harness/references/subagent-briefs.md`).

## Out of scope
- Will NOT touch: `loop-ship/SKILL.md`, `push-safety.md`, `commit-standards.md`, `modes-ab.md` (just restructured by the git-mode split), `naming-extraction.md`, `greenfield-sweep.md`, `loop-verdict`, `loop-build`.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `.agents/skills/loop-check` | size table picks reviewers; JSON findings; report format | reviewer contract, component lens | ride |
| `.agents/skills/loop-orchestrate` | board procedure holds the page template | references | ride |
| `.agents/skills/router`, `loop-ship` | tie-breaks, concurrency | references | ride |

## Foundation signals
- none. Absorbed: none.

## Size
S — text in four skills; one outcome.
Cut into laps: none.

## Plan
1. Component lens and reviewer contract; summary line.
2. Board template split; tie-breaks; concurrency.
3. No-loss check by a read-only subagent, including byte-identity of the size table, gate list and page template; `loop-check` evals three runs before and after.

## Ledger (no information loss)
| Removed | Class | Where it lives now |
|---|---|---|
| 0–5 scores, /170 total, thresholds, generic rubric items | scrapped by decision (D3) / model-native | six checks in `component-lens.md` |
| JSON findings schema, grouped report format | scrapped by decision (D2) | one findings line per finding; `loop-check` § Output |
| "Allowed reads" config list, fixed lens counts | scrapped by decision (D2) | one rule + the diff; the parent looks further when asked |
| Board page template | moved (D4) | `test-board-page.md`, byte-identical |
| Pairwise tie-break entries | duplicate (D5) | each skill's § Not for; ordering rules kept |
| Cleanup / debug-pattern block in `concurrency.md` | duplicate (D6) | `loop-ship` step 1; `patterns.md` header gate via `meta-learn-lessons` |

No-loss check: independent subagent. Size table, grading basis, gate list and the page template confirmed unchanged. First pass MISSING 2 (the "no Storybook" fact; an undeclared deviation being a finding), both restored, plus one risk it raised and I fixed: a diff-only naming reviewer could not see a third copy, so the parent now passes the search hits for existing copies. Broken pointers 0.

## Decisions
DECISIONS.md D1–D6.
