# Brief — Research and ideation skills

Task: orchestrator thread (no app-tasks.json row) · Lap: temp_job_research-ideate · Harness: v0.44.0

## Problem
Research has no home: seven places each look a bit and each decide their own depth. Options are devised in three places with three shapes. So nobody can say how deep a lap looked, or why these options and not others.

## Research
Research: research and option-devising in the harness skills (2026-12-17)
Rung reached: 2, because the request names a solution (two skills) for a problem that sits in existing files; everything involved is inside this repo's skills
Kind: problem
The thing: how a lap decides how far to read before it scopes, and how it comes to the options it shows the owner
Today's route: `loop-refine` step 2 reads vision → READMEs → code, then `intake-check.md`, `grounding.md`; step 7 `claim-check.md`; `spec-check-layer` traces; `loop-plan` step 2 investigates, with `spec-reuse-package`, `review-precedent.md`, `research-api.md`; bugs go to `spec-debug-runtime`. Options: `asking.md` § The options and § Challenging the premise, `challenge.md` § Options, `fork-checklist.md` (each read in full, once)
What exists: the seven research places and three option places named in the orchestrator's brief (all confirmed by reading them); a decision card on the owner board that marks `recommended` openly (`owner-board-page.md`, one renderer); eval layout under `evals/` (23 cases)
Cause or need: no file owns depth or devising, so each place carries its own rule (seen in every file above)
Looked at: the files above, `validate-skills.cjs`, the skill template, `decisions-template.md`, `ready-check.md`, the `agent-behavior` rule
Not looked at: the Lesmateriaal repo and its guide in the original (only the orchestrator's summary); how the eval cases score, since they were not run
Assumptions: none
Could not find: none

## Success check
Every one of the seven research places and three option places points to `spec-research-problem` or `spec-ideate-directions`, no trim / streamline / reframe ladder and no second depth rule is left in `.agents/skills/`, and `pnpm validate:skills`, `validate:docs`, `validate:structure` and `test:classify` pass.

## Owner test
none — skills and one board-page field. The only app change is two helper lines under "Write a one-page brief" on the /harness page. The owner judges the example run (`EXAMPLE_RUN.md`) on the board.

## In scope
- `spec-research-problem` (rungs, signals, the note) and `spec-ideate-directions` (why-chain, floor, directions, card, short form), catalog rows, one eval case each.
- Pointers from `loop-refine` (step 2, intake check, grounding, claim check, asking, templates, ready check), `loop-plan` (step 2, fork checklist, precedent review, API research), `spec-check-layer`, `spec-reuse-package`, `spec-debug-runtime`, `spec-simplify-flow`, router references, the workflow-layers doc.
- Directions card on the owner board: `recommendation` fold.

## Out of scope
- Will NOT do: feedback intake (the guide's third part) — excluded for now by the owner.
- Will NOT touch: `.claude/rules/**`, configs, `src/config/app-tasks.json`.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| loop-refine | reads and decides depth itself | step 2, § Conditions, references | ride — point to the new skills |
| loop-plan | investigates and enumerates forks itself | step 2, step 3, fork checklist | ride |
| spec skills (check-layer, reuse-package, debug-runtime, simplify-flow) | each traces or searches by its own depth | their first steps | ride |
| owner board | decision card, open recommended mark | `owner-board.md` § Cards, page `decisionBody` | ride — one optional field |
| harness-overview (app) | lists every skill; a drift test fails on a missing one | `harnessOverviewContent.ts`, `loop-refine` helpers | ride — two lines (found when merging main: the full test run caught it, the CI run on changed files did not) |
| two new skills | Not found | `.agents/skills/` | new — no file owns the subject |

## Foundation signals
- Absorbed: none

## Size
M — one concept pair across two new skills and thirteen existing skill files; no app code.
Cut into laps: none

## Plan
Acceptance test: `pnpm validate:skills && pnpm validate:docs && pnpm validate:structure && pnpm test:classify`, plus `grep -rniE "streamline|reframe" .agents/skills` returning nothing.
1. Write both skills from the template (`meta-write-skill`) — gate: validate:skills.
2. Rewire the ten places; run the no-information-loss pass on every removed line — gate: validate:docs.
3. Directions card: `owner-board.md`, page field — gate: `node --check` on the page script.
4. Catalog, loop map, tiebreaks, layers doc, eval cases, mirror sync — gate: all four commands.
5. Run both skills by hand on a backlog task; send note and directions to the orchestrator.

## No-information-loss
Every removed or moved instruction, and where it is now.

| Was | Now |
|---|---|
| `loop-refine` step 2: read the vision, then READMEs, then code paths | `spec-research-problem` § Rungs (README first, then code; vision at rung 3); step 2 keeps "recorded decisions live in READMEs, the vision and the rules" |
| `loop-refine` step 3 and § Conditions: bugs → `spec-debug-runtime`, reproduce only | `spec-research-problem` rung 1 (calls `spec-debug-runtime` steps 1–2 only); step 3 keeps "pin the failing behavior only" and the size rule |
| `intake-check.md`: answer silently from vision, READMEs, code | `spec-research-problem` (depth) + the same four answers, taken from the note |
| `intake-check.md`: smallest version; a workaround can shrink the scope | `spec-ideate-directions` step 2 (floor) and step 5 (workaround counts as existing); kept as a pointer line |
| `intake-check.md`: "its answers cost a few reads" | dropped: a depth judgement, replaced by the signals |
| `intake-check.md`: this check adds no owner question | kept, narrowed: `Could not find` lines are research's (D6) |
| `grounding.md`: search only the feature area and its direct dependencies | `spec-research-problem` § Rungs and § Signals |
| `asking.md` § The options, first bullet (alternatives found by reading the repo; no options from a list of axes; read further before asking early) | "no options from a list of axes" kept in `asking.md` and in `spec-ideate-directions` step 8; reading further is `spec-research-problem` § Signals |
| `asking.md` § Challenging the premise: what the premise option can be; never a generic rethink (refine-core-path D2) | `spec-ideate-directions` step 7; "when the owner picks it" stays in `asking.md` |
| `fork-checklist.md`: only one option "after a real search (repo neighbors + obvious alternatives)" | `spec-research-problem` (no signal left) |
| `challenge.md` § Options: Trim → Streamline → Reframe → Replace flow | `spec-ideate-directions` steps 2–4 (floor, one step deeper, the flow going away as the deepest link) |
| `challenge.md` § Options: what each option states | kept in `challenge.md` § Directions, mapped onto the card fields in `directions-card.md` |
| `spec-simplify-flow`: inside the loop pick by the fork checklist; owner-direct ask once, pick becomes a backlog task | `spec-ideate-directions` § Output (owner picks or short form); "owner-direct: the pick becomes a backlog task" kept in step 6 |
| `standards-align.md`: options are challenge's; gap table and label go along as constraints; contract changes get a precedent review | kept, reworded to "directions" |
| `spec-check-layer` step 1: trace the real behavior | kept: from the research note, or rung 1 without one |
| `ready-check.md` check 5: "rejected alternative" | "alternative that was weighed", no verdict (D7) |

## Decisions
DECISIONS.md rows D1–D15; no recorded-decision conflict left open (D5, D6 and D12 say how the new behavior sits beside `agent-behavior` § How to ask, refine-intake-check D1 and the stop list).
Claim check: fresh-eyes review of the whole diff by a read-only subagent — links and repo claims confirmed; 1 blocker and 7 should-fix findings on consistency, all applied (order of intake and research, leftover "reproduce" lines, the lost "no options from a list of axes" sentence, option count on the card)
