# Brief — Lesson refresh pass and sizing test (from Compound Engineering)

Task: Lesson refresh pass and sizing test (from Compound Engineering) · Lap: temp_job_lesson-refresh-sizing · Harness: v0.44.0
Compound Engineering piece, one per lap (compound-engineering-adoption D3); two outcomes kept together by the owner (D1). Orchestrated thread: the owner talks to the orchestrator.

## Problem
Saved lessons are never re-checked against the code, so a lesson whose file, symbol or behavior has changed keeps steering later laps wrongly. And `loop-plan` has no rule for safeguards nobody asked for (guards, retries, recovery paths, modes), so plans either over-build them or drop real ones silently.

## Success check
After this lap: (a) `meta-learn-lessons` has a refresh job that lists every saved lesson, checks each against the current code, classifies it Keep / Update / Move down / Consolidate / Delete, applies citation fixes in place and brings every removal, narrowing or move to the owner before applying; `meta-audit-harness` can call it. (b) `loop-plan`'s fork checklist has a sizing test: an unrequested mechanism is built only when a contract requires it, when harm would land before anyone catches it, or when adding it later is expensive; a mechanism that fails the test is logged as considered and not built.

## Owner test
none — skill changes; nothing shows in the app. Consent for the `.agents/skills/**` edits: given by the owner through the orchestrator (D1).

## In scope
- (a) New `meta-learn-lessons/references/refresh.md`; a refresh entry in `meta-learn-lessons` SKILL.md (description trigger, Steps, Edges); a `Calls` entry in `meta-audit-harness` SKILL.md.
- (a) One eval case `meta-learn-lessons/evals/refresh-flags-stale-lesson/`.
- (b) New § Sizing test in `loop-plan/references/fork-checklist.md`; `loop-plan` step 3 names it.
- Archive the backlog task in the ship commit (the orchestrator asked for it this time).

## Out of scope
- Will NOT do: other Compound Engineering pieces (progress list, pressure test, showing alternatives); a scheduled or automatic refresh; reviewers applying the sizing test in `loop-check` (CE does; a later lap if wanted).
- Will NOT touch: `.claude/rules/**`, product code, the home ladder in `lesson-procedure.md` § 3 (refresh reuses it).

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `meta-learn-lessons` | Steps 1–7 capture one lesson after a mistake; lessons are indexed by `Lessons: Lesson-scope: <repo\|harness> — <file § section>` lines in `DOC_DECISION_LOG.md` or a `docs(harness): lesson —` commit (`references/lesson-procedure.md` § 4); nothing re-checks saved lessons | a second job, chosen at the top of § Steps; new `references/refresh.md` | new job + ride |
| `meta-audit-harness` | Coherence and context-cost lenses over rules, skills and docs; no lens checks lessons against code | `Calls` row | ride |
| `loop-plan` | Step 3 runs `references/fork-checklist.md` before writing product, scope or architecture-boundary choices; the checklist bans speculative platforms and ports (seams), not unrequested safeguards | new § Sizing test; step 3 names it | ride |
| `meta-learn-lessons/evals/` | cases `area-lesson-avoids-always-on`, `mechanical-lesson-becomes-check`, built on `eval-scaffold.sh` helpers | third case | new |
| Backlog | `src/config/app-tasks.json` holds the task; `app-tasks-archive.json` the done list | ship commit moves it | ride |

Overrun rule (skill-loop D51): a diff that touches a feature area **not** in this table stops the lap.

## Foundation signals
- none found in the touched files.
- Absorbed: none.

## Size
S–M — two new references, three small SKILL edits, one eval case.
Cut into laps: none.

## Decisions
`DECISIONS.md` D1–D6; no conflict with a recorded decision.
Claim check: 9 confirmed · 0 refuted · 0 unverifiable
