# Brief — slimmer meta skills

Task: orchestrator request (harness simplification run, lap 10) · Lap: temp_job_meta-skills-slim · Harness: v0.44.0

## Problem
The meta skills (harness upkeep) carry a scored grading rubric that rewards the opposite of this harness's own rules, audit briefs that make every lens re-read the whole harness, and procedures stated twice.
Evidence / Workaround: harness simplification audit at `932caeb`; the two recorded audits did not follow the old fan-out and worked · workaround: none.

## Success check
No meta skill holds a score, a forced fan-out or a second copy of its procedure; the no-loss verifier, the lesson home ladder with proof-before-ask, the manual `/learn` contract and every trigger phrase are unchanged; an independent read-only check finds no repo-specific instruction lost.

## Owner test
none — skill text only.

## In scope
- `meta-grade-rule`, `meta-audit-harness` (references), `meta-learn-lessons/references/lesson-procedure.md`, `meta-write-adoption-guide`, `meta-write-skill/references/{authoring,skill-template}.md`, the eval runner's header comment.
- Pointers: `router/references/tiebreaks.md`, `documentation/DOC_AGENT_WORKFLOW_LAYERS.md` (adoption-guide rows), `documentation/handoffs/README.md`.

## Out of scope
- Will NOT touch: `meta-intake-harness`, `meta-compress-output`, `meta-learn-lessons/references/refresh.md`, `harness_scan`, `.claude/rules/`.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `.agents/skills/meta-*` | called by loop-verdict, the owner and each other | references | ride |

## Foundation signals
- none. Absorbed: none.

## Size
S — text in five skills; one outcome.
Cut into laps: none.

## Plan
1. Critique in place of the score; one question per audit lens; one ownership table.
2. Lesson procedure and adoption guide: one statement each.
3. No-loss check by a read-only subagent, including byte-identity of the ladder and the verifier.

## Ledger (no information loss)
| Removed | Class | Where it lives now |
|---|---|---|
| 1–5 rubric, weights, letter grades, scoring template | scrapped by decision (D2) | `rubric-and-standards.md` § Critique |
| Orient step, registry, N×N matrix, structural scores, model slug | scrapped by decision (D3) | one question per lens in `subagent-briefs.md` |
| Five `domain-*.md`, `vague-conditionals.md` | merged (D4) | `coherence-audit.md` § Who owns what; the Triggers lens |
| Coherence workflow phases, triggers, "what this is NOT" | duplicate | `meta-audit-harness/SKILL.md` Steps, description, Not for |
| Lesson procedure repeats, anti-pattern list, report section | duplicate | kept once each; ladder, fallback, scope tag verbatim |
| Adoption procedure, voice file, config block, copy instructions | merged (D7) | template § Rules for the writer; `SKILL.md` step 1 |

No-loss check: independent subagent. Ladder and verifier confirmed byte-identical (the verifier apart from its Inputs sentence); every trigger phrase kept. First pass MISSING 3 (low: the per-skill brief ownership row and the "what each tool loads" question, both restored; the model slug, dropped on purpose and added to D3) and 3 stale pointers outside the skills, fixed.

## Decisions
DECISIONS.md D1–D7.
