# Brief — Approved artifact fixes the target

Task: reference fidelity (fork tester feedback) · Lap: temp_job_match-approved-design · Harness: v0.44.0
Orchestrated thread: the owner talks to the orchestrator; skill-edit consent given in this thread's chat.

## Problem
A fork tester had an approved demo, then handed the agent a style guide and a brief; the agent read those as orders and redesigned six times, ending back at the demo. Nothing in the harness says an approved artifact fixes the target, and the foundations lesson (D1, `grounding.md` § Ride vs new) tells refine to challenge a precedent before riding it without separating mechanism from look.

## Success check
After this lap, `loop-refine`'s ready check has a sixth check: when the request names an artifact the owner approved, the success check is parity with it and any visual or behavioral deviation is a scope fork asked with the question tool (parks under the away switch as a conflict with a recorded decision); `grounding.md` § Ride vs new limits the D1 challenge to mechanism, not an approved look; step 9 names the new check.

## Owner test
none — skill changes; nothing shows in the app.

## In scope
- `loop-refine/references/ready-check.md`: check 6 and its fix path.
- `loop-refine/references/grounding.md`: one sentence in § Ride vs new.
- `loop-refine/SKILL.md` step 9: name the sixth check (orchestrator told first).

## Out of scope
- Will NOT do: a new asking reason in `agent-behavior` (deviation is already a conflict with a recorded decision).
- Will NOT touch: `.claude/rules/**`; loop-refine steps 4/7, loop-map, rule-audit.md, loop-check (sibling laps); `src/config/app-tasks.json`.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `loop-refine/references/ready-check.md` | Five checks on the written brief and decisions | new check 6 + fix path | ride |
| `loop-refine/references/grounding.md` | § Ride vs new: standard technique first (foundations D1) | one sentence | ride |
| `loop-refine/SKILL.md` | Step 9 lists the ready checks by name | step 9 wording | ride |

Overrun rule (skill-loop D51): a diff that touches a feature area **not** in this table stops the lap.

## Foundation signals
- none found in the touched files.

## Size
S — two reference edits and one word list.
Cut into laps: none.

## Decisions
`DECISIONS.md` D1–D2; no conflict with a recorded decision.
Claim check: 3 confirmed · 0 refuted · 0 unverifiable
