# Brief — short core path for loop-refine

Task: orchestrator request (harness simplification run, lap 8) · Lap: temp_job_refine-core-path · Harness: v0.44.0

## Problem
`loop-refine` grew a clause per fix: step 2 is one 1.6 KB sentence with eight conditions, and `asking.md` scripts the wording of every question (label formats, a six-part template, a challenge option on every question).
Evidence / Workaround: harness simplification audit and the "bound, don't prescribe" memo at `932caeb`; debt signal I6 (third patch of a kind) · workaround: none.

## Success check
The nine steps read as a short core path; every condition is one row that names when to open which file; `asking.md` holds no label format or required template and offers a challenge option only when a premise is in doubt; the #75–#77 behaviors (reference parity, XS lane, one-piece, intake, claim check) are unchanged; an independent read-only check finds no repo-specific instruction lost.

## Owner test
none — skill text only.

## In scope
- `loop-refine/SKILL.md` (Steps, § Conditions, Calls row), `references/asking.md`, `grounding.md`, `requirements.md`, one pointer in `ready-check.md`.
- `loop-plan/references/fork-checklist.md`: label formats, the internal challenge line, the duplicate § Ask vs log table.
- `loop-refine/evals/conflict-asks-once`: one grader and the case text.

## Out of scope
- Will NOT touch: `one-piece.md`, `intake-check.md`, `claim-check.md`, `ready-check.md` checks, `outcome-slices.md`, the templates, `loop-backlog/references/onboarding.md` (D7), `.claude/rules/`.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `.agents/skills/loop-refine` | step 2 carries eight inline conditions | Steps, § Conditions | ride |
| `.agents/skills/loop-plan/references/fork-checklist.md` | cites `asking.md` label formats | generality table, tie resolution | ride |

## Foundation signals
- I6 (third patch of a kind) on `loop-refine` step 2: taken in this lap.

## Size
S — text in one skill and one shared reference; one outcome.
Cut into laps: none.

## Plan
1. Rewrite `asking.md`; align the fork checklist.
2. Core path + § Conditions in `SKILL.md`; trim `grounding.md` and `requirements.md`.
3. Grader to behavior; no-loss check; `loop-refine` evals three runs before and after.

## Ledger (no information loss)
| Removed | Class | Where it lives now |
|---|---|---|
| Challenge option on every question, internal `[Challenge:]` line | changed by decision (D2) | `asking.md` § Challenging the premise; fork checklist "Doubtful premise" |
| `[Wins:]` / `pays:` labels, question-shape table, six-part template, anti-patterns | scrapped by decision (D3) | plain rules in `asking.md` § The options, § Around the question |
| Turn contract | duplicate | `agent-behavior` rule § How to ask, § Turn ending; "think between questions" kept |
| Step 2 inline conditions | moved | `SKILL.md` § Conditions, one row each |
| Step 7 and step 9 explanations | duplicate | `claim-check.md`, `ready-check.md` |
| Typed-requirements table, journey checklists, "information still missing" | scrapped by decision / model-native | story, transition-table and follow-or-ask rules kept |
| Grounding stage table, interrogation priority list, roles | merged / duplicate | one ordering sentence in `grounding.md`; `agent-behavior` § Agent Role |
| Fork checklist § Ask vs log | duplicate | its "Not a fork" table and checklist steps 3–4 |

No-loss check: independent subagent, first pass MISSING 4 (two conditions that had become too narrow: grounding and the intake judgment now run as before; two small `asking.md` clauses), all restored; broken pointers 0.

## Decisions
DECISIONS.md D1–D7.
