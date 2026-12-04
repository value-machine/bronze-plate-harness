# Brief — lighter plan for small laps

Task: orchestrator request (harness simplification run, lap 7) · Lap: temp_job_lighter-plan-small-laps · Harness: v0.44.0

## Problem
`loop-plan` tells every lap, whatever its size, to apply the deep-module pass, and that pass pulls in a scoring rubric, a glossary and a sub-agent procedure. A one-line change is told to read about 33 KB of planning method first.
Evidence / Workaround: harness simplification audit at `932caeb`; same lesson as the XS fast lane (#77) · workaround: none.

## Success check
A small lap on clean modules reads `SKILL.md`, the size rubric and the debt signals (about 14 KB) and nothing else unless a condition in § Calls holds; no file under `loop-plan/references` holds a score formula, a forced sub-agent count or an owner gate the loop does not have; an independent read-only check finds no repo-specific instruction lost.

## Owner test
none — skill text only.

## In scope
- `loop-plan/SKILL.md` step 2 and step 6; `deepen-modules.md`, `review-precedent.md`, `precedent-rubric.md`, `plan-template.md`, `remove-feature.md`, `removal-assets.md`, `semantic-placement.md`.
- Deleted: `warrant-rubric.md`, `interface-design.md`, `module-language.md`, `precedent-alert.md`, `rules-registry.md`.
- Pointers: `loop-build/SKILL.md`, `loop-check/references/rule-audit.md`, `meta-learn-lessons/references/lesson-procedure.md`, one row in `documentation/DOC_AGENT_WORKFLOW_LAYERS.md`.
- Two format-only graders in the `loop-plan` evals.

## Out of scope
- Will NOT touch: `fork-checklist.md` (lap 8), `plan-review.md`, `debt-signals.md`, `research-api.md`, `.claude/rules/`.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `.agents/skills/loop-plan` | step 2 always applies deepen-modules | step 2, step 6, references | ride |

## Foundation signals
- none. Absorbed: none.

## Size
S — text in one skill plus pointers; one outcome.
Cut into laps: none.

## Plan
1. Make the deep-module pass conditional; fold what survives of the cut files into `deepen-modules.md` and `review-precedent.md`.
2. Rewrite `remove-feature.md` and `semantic-placement.md`.
3. No-loss check by a read-only subagent; evals for the `loop-plan` cases, three runs before and after.

## Ledger (no information loss)
| Removed | Class | Where it lives now |
|---|---|---|
| 0–22 consolidation score, boosters | scrapped by decision (D3) | hard gates and the practical shortcut in `deepen-modules.md` § 4 |
| Interface-design fan-out and owner presentation | scrapped by decision (D4) | one sentence in `deepen-modules.md` § 5 |
| Glossary file | reduced (D2) | vocabulary paragraph in `deepen-modules.md`; deletion test § 2, seam rule § 4 |
| Alert template | folded | `review-precedent.md` § Alert |
| Rubric "when to run", "plan section" | duplicate | `architecture` rule § Pattern risk; `plan-template.md` § Pattern & precedent |
| Rules registry | duplicate | `documentation/DOC_RULES_INDEX.md`; path-scoped list in `SKILL.md` step 6 |
| Remove-feature narration, tool lists, build detection | model-native | principles, layers, traps, execution rules kept |
| Placement report template, option A / B move menu, impact formula | scrapped / duplicate | `file-placement` rule § File moves and renames |

No-loss check: independent subagent, first pass MISSING 2 (two triggers for the deep-module file that had no signal; the reminder to update the path-scoped list when a rule is added), both restored; broken pointers 3 (phase names in `removal-assets.md`), fixed, plus one that was already broken before this lap.

## Decisions
DECISIONS.md D1–D8.
