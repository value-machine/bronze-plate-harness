# Brief — loop-refine intake check (adopted pressure test)

Task: loop-refine: silent pressure test (from Compound Engineering) · Lap: temp_job_refine-intake-check · Harness: v0.44.0
Owner-shaped design relayed by the orchestrator (D1). Orchestrated thread: the owner talks to the orchestrator.

## Problem
`loop-refine` drafts every request as if the owner had already chosen the solution, so a request that is really a problem, or a signal from someone else (user feedback, tester note), is scoped without asking who has it, what they do today and what the smallest useful version is, and without recording how much evidence stands behind it.

## Success check
After this lap, `loop-refine` step 2 judges the request's state (decided change / problem or need / outside signal) from its wording and context; for the last two it silently answers who has it, today's workaround, the smallest version and (outside signal) the evidence, writing `unknown` instead of guessing; a good workaround can shrink the scope; the answers land in the brief's Problem and In scope plus an Evidence / Workaround line; no new owner question is added.

## Owner test
none — a skill change; nothing shows in the app. Consent for the loop-refine edits: given by the owner through the orchestrator (D1).

## In scope
- New `loop-refine/references/intake-check.md`; step 2 and the `Calls` row name it.
- `brief-template.md`: an Evidence / Workaround line under § Problem, filled only for states 2–3.
- One eval case `evals/outside-signal-records-evidence/`.
- Comparison doc: piece 2's verdict updated to the adopted form.
- Archive the pressure-test backlog task in the ship commit (the orchestrator asked for it for this lap; it owns task state otherwise).

## Out of scope
- Will NOT do: a new task field for the state; showing alternatives (its own backlog task).
- Will NOT touch: `agent-behavior` § When to ask (no rule edit), `.agents/skills/**` outside loop-refine.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `loop-refine` | Step 2 reads the vision, feature READMEs and code, then runs the one-piece check; step 4 drafts the brief; step 6 asks only stop-list items; step 9 runs the ready check | end of step 2, before drafting; `Calls` row | ride |
| `loop-refine/references/` | `ready-check.md` checks the brief at the end of refine; `brief-template.md` § Problem is one sentence "who has what problem" | new `intake-check.md`; one template line | new + ride |
| `loop-refine/evals/` | three cases: `bundled-request-asks-which-piece`, `conflict-asks-once`, `sharp-request-no-questions` | fourth case | new |
| Comparison doc | `documentation/jobs/harness/2026-11-20-COMPOUND_ENGINEERING_COMPARISON.md` § ce-brainstorm pieces, row 2 (pressure test): "Improves only as a silent self-check" | row 2 verdict | ride |
| Backlog | `src/config/app-tasks.json` holds "loop-refine: silent pressure test (from Compound Engineering)" | ship commit archives it | ride |

Overrun rule (skill-loop D51): a diff that touches a feature area **not** in this table stops the lap.

## Foundation signals
- none found in the touched files.
- Absorbed: none.

## Size
S — one new reference, two small edits, one eval case, one doc line.
Cut into laps: none.

## Decisions
`DECISIONS.md` D1–D4; no conflict with a recorded decision (no new owner question; asking rule unchanged).
Claim check: 7 confirmed · 0 refuted · 0 unverifiable
