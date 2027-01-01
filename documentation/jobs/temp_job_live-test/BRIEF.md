# Brief — Merge on green, owner tests live

Task: Merge without asking, test live (owner board card `backlog--live-test`) · Lap: temp_job_live-test · Harness: v0.44.0

## Problem
The question "may I merge?" and the wait for a Pass on the PR preview hold work up for hours or days, while the owner never tests on previews, only on the live app.

## Research
Rung 3 (the ecosystem). The Pass-before-merge order sits in one table row (`git-workflow` rule § Mode behavior table), one guard line (§ Guarding `main` item 3) and the skills that act on them. Under Model C the live app is `main`. The host reports its production build as a check run on the merge commit (`Workers Builds: <worker name>`, seen on 752e5c9), so "is the merged version live" can be read with the same `gh api` call the merge already uses. After a merge nothing in git says "the owner hasn't tested this": the lap folder is removed at the next catch-up, so without a board the fact is lost. Starting text: a sister project's commit with the same decision.

## Success check
Under `model-c`, no rule, skill, doc or the `/harness` page tells an agent to wait for the owner's Pass before merging a green PR, and each of them that names the owner's test points at the live app after the merge; under `model-a` / `model-b` the Pass still comes before promote.

## Owner test
app — on the live `/harness` page the loop reads: package and put it live, then you try the live app. (The behaviour itself shows the next time a lap lands.)

## In scope
- The order: merge on green without asking, live check, then the owner's test; what still holds a merge.
- What Pass, Change and Drop do after a merge; how untested live changes stay listed; what the PR preview is for.
- The owner-board card text and the page's button and link words.
- The `/harness` overview, its screenshot, and the docs that describe the old order.

## Out of scope
- Model A/B behaviour. Redesigning consent (thread approve-once). Card links and guards (threads board-links, card-guard).
- Republishing live boards. `src/config/app-tasks.json`.

## Edges
| Feature / area | Ride or new | Loop today |
|---|---|---|
| `git-workflow` + `agent-behavior` rules | ride | the mode table owns the order; "by merging the PR" counts as an owner decision |
| `loop-ship`, `loop-verdict`, `loop-orchestrate`, `loop-backlog`, `router` and their references | ride | merge after Pass |
| owner board (contract + page) | ride | PR card with `preview`, Pass = "Tap again to merge" |
| `harness-overview` feature | ride | "It never goes live by itself", "You try the preview and decide" |

## Size
S — one behaviour, two areas (agent harness, one content file). No schema, no dependency.

## Foundation signals
none

## Decisions
owner: D1, D2 · agent: D3–D8, clear winners
Claim check: 3 confirmed on the live repo (production build check run on 752e5c9, live link answers 200, size ratchets) · wording sweep by a fresh reviewer subagent, findings fixed

## Plan
Acceptance test: `src/features/harness-overview/services/harnessOverviewContent.test.ts` ("should put the change live before the owner's test …") plus the sweep in the last gate.
1. Protected edits as one script, the applied script (removed after use) (exact-match replacements, fails on any miss) — gate: clean run on a scratch copy of `main`.
2. Unprotected docs, `/harness` content, screenshot, decision log — gate: Vitest for the feature, `pnpm validate:docs`.
3. Update from `main` once the orchestrator says so, run the script, sync mirrors — gate: `pnpm validate:skills`, `test:classify` (size ratchets), `validate:docs`, lint, type-check, `test:run`, structure, arch, feature docs and size.
4. Sweep: every remaining "Pass" / "preview" / "merge" line outside A/B text read against the success check.
