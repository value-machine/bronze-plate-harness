# Brief — one procedure per spec skill (part 1: performance, debug)

Task: orchestrator request (harness simplification run, lap 6) · Lap: temp_job_spec-skills-one-procedure · Harness: v0.44.0

## Problem
`spec-optimize-performance` and `spec-debug-runtime` each state their procedure twice: the short `SKILL.md` § Steps and the old skill body kept beside it as a reference. The old copy carries owner gates ("wait for user input"), mandatory report templates and textbook question lists that `SKILL.md` overrides, and it loads on every use.
Evidence / Workaround: harness simplification audit at `932caeb` · workaround: the model overrules the old copy on each run.

## Success check
For both skills, `SKILL.md` § Steps is the only procedure; the references hold guardrails and repo knowledge only, with no owner gate beyond the stop list and no required report template. An independent read-only check finds no repo-specific instruction lost.

## Owner test
none — skill text only; nothing changes in the app.

## In scope
- `spec-optimize-performance/references/optimization-levels.md`, `react-perf-vite.md`, and the `SKILL.md` pointers into them.
- `spec-debug-runtime/references/scientific-method.md`, `hypothesis-mode.md`, `patterns.md`, `strategy.md` (folded in), and the `SKILL.md` pointers.

## Out of scope
- Will NOT touch: the other four spec skills (part 2), `.claude/rules/`, the 20 `rules/` tips (D6), descriptions and triggers.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `spec-optimize-performance` | called by loop-plan, loop-check | references | ride |
| `spec-debug-runtime` | called by loop-refine, loop-build, loop-ship | references | ride |

## Foundation signals
- none. Absorbed: none.

## Size
S — text in two skills; one outcome.
Cut into laps: part 2 (reuse, simplify, check-layer, load-context) is its own PR.

## Plan
1. Rewrite the references to what the steps lean on; repoint `SKILL.md`.
2. No-loss check by a read-only subagent; restore anything it finds missing.
3. Sync mirrors; gate list; evals for the loop skills that call these two, before and after.

## Ledger (no information loss)
| Removed | Class | Where it lives now |
|---|---|---|
| Level 1–3 question lists, code-smell reference, investigation checklists, example stubs | model-native | — (levels and outcomes kept in § The four levels) |
| Hotspot option menu, "wait for user input", "user decides" | overridden by `SKILL.md` Owner stops | D3 |
| Phase 4 step lists, architecture checklist | duplicate | § Before and after a change; `architecture` rule |
| Priority formula | shortened | ordering and cut-offs kept in § The four levels |
| Debug output structure, expected input, boundaries tables | overridden / duplicate | `SKILL.md` § Output, § Not for |
| Preflight + process guardrails + `strategy.md` | merged | `scientific-method.md` § Before the first hypothesis, § Guardrails for every evidence loop |
| Hypothesis-mode worked example | model-native | block format and rules kept |
| N8N pattern | other app | D4 |
| Four other-app pattern entries | folded or rewritten as classes | `patterns.md` generic entries + "Persisted client state cleared on logout" |

No-loss check: independent subagent, first pass MISSING 2 (localStorage-on-logout class; churn / fan-out cut-offs), both restored; broken pointers caused by this change: 0.

## Decisions
DECISIONS.md D1–D6.
