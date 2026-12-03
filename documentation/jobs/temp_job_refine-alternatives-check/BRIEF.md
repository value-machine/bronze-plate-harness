# Brief — Enforce named alternatives for visible choices

Task: loop-refine: show alternatives for visible choices (from Compound Engineering) · Lap: temp_job_refine-alternatives-check · Harness: v0.44.0
Owner picked the recommended form: enforce the existing rule, no new asking reason (D1). Orchestrated thread: the owner talks to the orchestrator.

## Problem
The fork checklist already forbids locking a product choice without naming alternatives and already counts the owner's preferences as ties, but nothing checks it after drafting: the harness-overview page format was logged as "first choice" with no alternatives, nobody caught it, and the owner reversed it at Stop 2 (harness-overview-page D1 → D12), costing a build round.

## Success check
After this lap, `loop-refine`'s ready check (step 9) also reads the lap's `DECISIONS.md` and fails when a Closed row that locks a product, scope or visible choice names no rejected alternative; the fork checklist's Tie definition says a choice the owner would see in the app (look, format, placement) is owner-owned even when it sounds technical, citing harness-overview-page D1 → D12; `agent-behavior` § When to ask is unchanged.

## Owner test
none — skill changes; nothing shows in the app. Consent: the owner's "Your recommendation. go." on the recommended form (D1).

## In scope
- `loop-refine/references/ready-check.md`: a decisions check with its fix path.
- `loop-plan/references/fork-checklist.md`: one clause in the Tie definition.
- `loop-refine/SKILL.md` step 9: name the fifth check (added after review).
- Comparison doc: piece 3's verdict.
- Archive the show-alternatives backlog task in the ship commit (orchestrator's request).

## Out of scope
- Will NOT do: a new asking reason, showing alternatives for every choice (both rejected, D1).
- Will NOT touch: `.claude/rules/**`, any `.agents/skills/**` file outside loop-refine and the fork checklist.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `loop-refine/references/ready-check.md` | Four checks on `BRIEF.md` (complete, consistent, focused, usable); reads `DECISIONS.md` only for Open rows blocked at refine, never whether a Closed row names its alternatives | new decisions check + fix path | ride |
| `loop-refine/SKILL.md` | Step 9 runs the ready check and lists its checks by name: complete, consistent, focused, usable by planning | step 9 wording | ride |
| `loop-plan/references/fork-checklist.md` | Tie = distinct-win tradeoffs or "a choice the owner owns — placement, preference, what counts as in"; "silent lock" anti-pattern forbids a clear winner with no alternatives named | Tie clause | ride |
| Comparison doc | `documentation/jobs/harness/2026-11-20-COMPOUND_ENGINEERING_COMPARISON.md` § ce-brainstorm pieces, row 3 (show alternatives) | row 3 verdict | ride |
| Backlog | `src/config/app-tasks.json` holds "loop-refine: show alternatives for visible choices (from Compound Engineering)" | ship commit archives it | ride |

Overrun rule (skill-loop D51): a diff that touches a feature area **not** in this table stops the lap.

## Foundation signals
- none found in the touched files.
- Absorbed: none.

## Size
XS — two short reference edits and one doc cell.
Cut into laps: none.

## Decisions
`DECISIONS.md` D1–D3; no conflict with a recorded decision.
Claim check: 6 confirmed · 1 refuted (corrected: ready-check already reads Open rows of DECISIONS.md) · 0 unverifiable
