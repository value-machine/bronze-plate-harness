# Brief — one procedure per spec skill (part 2: reuse, simplify, layer check, context)

Task: orchestrator request (harness simplification run, lap 6) · Lap: temp_job_spec-skills-one-procedure-2 · Harness: v0.44.0

## Problem
Four spec skills state their procedure twice: `SKILL.md` § Steps and the old skill body kept as a reference, which carries owner gates and report templates that `SKILL.md` overrides.
Evidence / Workaround: harness simplification audit at `932caeb` · workaround: the model overrules the old copy on each run.

## Success check
For `spec-reuse-package`, `spec-simplify-flow`, `spec-check-layer` and `spec-load-context`, `SKILL.md` § Steps is the only procedure, and an independent read-only check finds no repo-specific instruction lost and no broken pointer.

## Owner test
none — skill text only.

## In scope
- The four skills' references and the `SKILL.md` pointers into them; `spec-check-layer/references/procedure.md` folded into `SKILL.md`.

## Out of scope
- Will NOT touch: `workaround-shapes.md`, `alert-template.md`, `.claude/rules/`, triggers and callers.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| The four `spec-*` skills | called by loop-refine, loop-plan, loop-build, router | references | ride |

## Foundation signals
- none. Absorbed: none.

## Size
S — text in four skills; one outcome.
Cut into laps: none.

## Plan
1. Rewrite the references; repoint `SKILL.md`.
2. No-loss check by a read-only subagent.
3. Sync mirrors; gate list; evals.

## Ledger (no information loss)
| Removed | Class | Where it lives now |
|---|---|---|
| Option-pick and should-we stops, context-questions gate, "this skill owns execution", required-input waits | overridden by `SKILL.md` step 6 and the stop list | D2 |
| Output templates, examples from other stacks, search-source lists | model-native | — |
| "Order when both apply" rules, caller tables, Related lists | duplicate | `router/references/tiebreaks.md`, each `SKILL.md` Edges and Not for |
| `spec-check-layer/references/procedure.md` | folded | `SKILL.md` (core error, unasked obligation, ordering with precedent review, Not for rows) |
| Stale routes (`router` IMPROVE findings, `quick-piv`) | obsolete | — |

No-loss check: independent subagent, MISSING 0, broken pointers 0; one optional restore taken (where a Stay decision is recorded).

## Decisions
DECISIONS.md D1–D4.
