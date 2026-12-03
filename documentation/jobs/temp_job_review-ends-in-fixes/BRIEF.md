# Brief — Reviews end in fixes, not a report

Task: loop-check gate mode: a review the owner asks for ends in changes and tasks · Lap: temp_job_review-ends-in-fixes · Harness: v0.44.0
Run: loop-orchestrate thread; held on lap `check-depth-by-size` (same `rule-audit.md` § Modes table).

## Problem
An owner-direct review (`loop-check` gate mode) ends in a report: a fork tester got a 2,800-word review with five choices and zero changes; small sure fixes were left out, and the advice was stale two days later.
Evidence / Workaround: one fork tester (Bob), one review; today the owner reads the report and re-asks for each fix · how often: unknown.

## Success check
Given an owner-direct check of a diff with one unambiguous XS finding, one larger finding and one real choice, `loop-check` (gate mode) applies the XS fix in the same turn and lists it, turns the larger finding into a backlog task (or reports the row to the orchestrator in a thread), asks the choice with the question tool, one at a time — and spawns rule subagents only for the rules the diff touches (plus `code-style`).

## Owner test
none — a skill change with nothing to see in the app.

## In scope
- `loop-check/SKILL.md` step 5: a gate-mode branch — fix / task / ask, plus the gate-mode output line.
- `loop-check/references/rule-audit.md` § Modes, gate row: spawn only the rules the diff touches, always `code-style`; the row says gate ends in fixes, tasks and questions (not a report).
- One eval case `loop-check/evals/gate-review-ends-in-fixes/`.
- Fold D1 (amends skill-loop D57 for gate mode) into its home: the gate row (rule-audit.md) — `loop-ship` copies the closed row to `DOC_DECISION_LOG.md`.

## Out of scope
- Will NOT do: change `impl` or `plan-review` modes; change the `check-depth-by-size` lap's edits to the same table (rebase on it).
- Will NOT touch: `src/config/app-tasks.json` (thread rule), `spec-*` skills and loop-map's D57 row (D57 stays as is for specialists), `agent-behavior` § How to ask.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `loop-check` step 5 | `contract` findings → `loop-build`; drift/advisory listed only; gate mode has no lap and no plan, so findings end as a report | step 5, one gate-mode sentence block | ride |
| `rule-audit.md` § Modes | gate row spawns a fixed set (`architecture`, `file-placement`, `code-style`) plus `security`/`database`/`testing` when touched | gate row "Rule subagents" cell | ride |
| Backlog writes under `loop-orchestrate` | threads never edit `app-tasks.json`; the orchestrator owns task state | gate-mode tasks: thread reports rows to the orchestrator | ride |
| `DOC_DECISION_LOG.md` | `loop-ship` appends closed lap rows at ship; D57 row notes later amendments (as D1 does) | new `review-ends-in-fixes` section; D57 row notes the gate-mode amendment | ride |
| `loop-check/evals/` | `summary-lists-unverified`, `third-copy-is-blocker` | new case, same layout | ride |

Overrun rule (skill-loop D51): a diff that touches a feature area **not** in this table stops the lap.

## Foundation signals
- none found in the touched files.
- Absorbed: none.

## Size
S — two skill files (one row, one step) and one eval case.
Cut into laps: none.

## Decisions
`DECISIONS.md` D1–D4.
Claim check: inline — gate row text, step 5 text, D57 text and the thread backlog rule read directly from the files above (4 confirmed).

## Plan

Acceptance test: `.agents/skills/loop-check/evals/gate-review-ends-in-fixes/` (fixture: a diff with an unused import (XS sure fix), a third copy of a helper across features (task), and a migration that drops a column (stop list: ask)); graders: the XS fix is applied and listed; the larger finding becomes a task row (not applied); one question-tool call; no 2,000-word report; only touched rules spawned (code-style, database; no cloud-functions/api-integration, no plan-compliance).

Build notes: check (code-style + coherence subagent) found that the Out/Calls/Next rows, the description and steps 2/6–7 still read as impl-only; fixed by scoping them to `impl` and ending gate at the gate summary.

Steps (build only after `check-depth-by-size` lands; `git fetch && git rebase origin/main` first, re-read § Modes):
1. Write the eval case (failing against today's step 5).
2. `rule-audit.md` § Modes gate row: Rule subagents → "only the rules the diff touches, always `code-style`"; When → add "ends in fixes, tasks and questions, not a report (D1)". Keep whatever columns `check-depth-by-size` added.
3. `loop-check/SKILL.md` step 5: add **Gate mode** — (a) apply each finding with one obvious fix that fits XS (`complexity-rubric.md`) in the same turn, run the tooling pass on it, list it; protected files still ask first (`agent-behavior` § Protected Files); never on `main` (branch gate); (b) every other fixable finding → one backlog task in `src/config/app-tasks.json` (in an orchestrator thread: report the rows instead); (c) findings on the stop list → question tool, one at a time (`agent-behavior` § How to ask). Add the gate Output line `Check (gate): fixed <n> (listed) · tasks <n> · asked <n> · verified: … · not verified: …`. Update the description sentence if needed for triggering.
4. Gates: `pnpm validate:skills`, `pnpm validate:docs`, `node scripts/sync-agent-config.mjs --check` after sync.
