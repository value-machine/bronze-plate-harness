# Brief — XS fast lane in loop-refine

Task: orchestrator request (fork tester feedback) · Lap: temp_job_xs-fast-lane · Harness: v0.44.0

## Problem
A fork tester spent two days with no code output because every XS change ran the full Stop 1 ceremony (BRIEF.md, DECISIONS.md, claim-check subagent, ready check) before a one-file edit.
Evidence / Workaround: one fork tester, two days, relayed by the orchestrator · workaround: none, every lap ran the full lane · how often other forks hit it: `unknown`.

## Success check
An agent following `loop-refine` on a task sized XS writes no `BRIEF.md` and spawns no claim-check subagent: the brief is a single `brief` row in the lap's `DECISIONS.md` (restatement + success check + owner test + edge), and every later stage (loop-plan, loop-build, loop-verdict, router) finds the brief and plan there.

## Owner test
none — skill text only; nothing changes in the app.

## In scope
- `loop-refine` SKILL: an early size call in step 2; step 4 at XS writes the `brief` row instead of `BRIEF.md`; step 7 at XS is a self-check, no subagent; steps 8–9 confirm the size and run the ready check on the row.
- `decisions-template.md`: the `brief` row format and its Plan section; the file is created at XS even with no product decision.
- `brief-template.md`: one line pointing XS to the row.
- `claim-check.md` and `ready-check.md`: XS wording (no subagent; the row is what the ready check reads).
- Evals that fixture an XS lap with `BRIEF.md`: the loop-plan XS case moves to the `brief` row; the loop-refine sharp-request graders accept both lanes; downstream loop-check / loop-ship fixtures become size S.
- Readers of the brief or the XS plan: `loop-plan` (In/Out, step 1), `complexity-rubric.md` XS row, `plan-template.md`, `loop-build` In, `loop-verdict` In and step 0, `router` SKILL In and `loop-map.md` (lane note, lap detection).

## Out of scope
- Will NOT touch: `loop-check/references/rule-audit.md` (sibling lap check-depth-by-size owns it).
- Will NOT do: drop the branch, lap folder or PR for XS (they carry the lap through check and ship).
- Will NOT touch: S and M refine depth; one-piece, intake and ready checks stay, run proportionally.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `.agents/skills/loop-refine` | step 4 always drafts `BRIEF.md`; step 7 always spawns a claim-check subagent when claims exist; size is called at step 8 | steps 2, 4, 7, 8, 9; decisions and brief templates | ride |
| `.agents/skills/loop-plan` | step 1 reads `BRIEF.md`; XS/S plan goes in `BRIEF.md` § Plan | step 1, Edges, `complexity-rubric.md` | ride |
| `.agents/skills/loop-build`, `loop-verdict` | In reads `BRIEF.md` § Plan / success check / § Owner test | Edges In, verdict step 0 | ride |
| `.agents/skills/router` | loop-map detects laps by `BRIEF.md` | `loop-map.md` § Where a lap stands, SKILL In | ride |

## Foundation signals
- none. Absorbed: none.

## Size
S — harness text in four skills, no code; one outcome.
Cut into laps: none.

## Decisions
DECISIONS.md D1–D3.
Claim check: 7 confirmed · 1 refuted (plan-template.md also names the XS plan home; added to scope)

## Plan
Acceptance test: manual read — follow loop-refine for an XS task and confirm no step requires `BRIEF.md` or a subagent, and each later stage's In names the XS location. Plus `pnpm validate:skills` and `node scripts/sync-agent-config.mjs --check`.
1. Edit loop-refine SKILL, decisions-template, brief-template.
2. Edit readers: loop-plan SKILL + complexity-rubric, loop-build, loop-verdict, router SKILL, loop-map.
3. Sync mirrors; gate: `pnpm validate:skills`, sync `--check`, `pnpm validate:structure`, prettier on changed md if configured.
