# Brief — System skills

Lap: temp_job_system-skills · Harness: v0.44.0

## Problem
An agent that changes a large system of an app reads many files first, and the owner has to explain the system again each time.

## Success check
`node scripts/validate-skills.cjs --system <folders>` says a large or spread system needs a skill, a small one doesn't, and names the skill when one covers it; `pnpm validate:skills` fails on a system skill with a dead path or with anything that steers agents.

## Owner test
none — skills, one rule and a check script; nothing shows in the app.

## In scope
- One reference with the procedure, borders and template; run at the end of a lap (`loop-check`), loaded before planning (`loop-plan`).
- The check inside `scripts/validate-skills.cjs`, proven with fixtures.
- The exception in `agent-behavior` § Protected Files.

## Out of scope
- A real system skill: the template has no large system (largest: `tasks`, 19 files and 1,342 lines without tests).
- Automatic search for systems across the repo: the agent names the folders, because one system often spans several features (a feature is limited to 25 files).
- `loop-ship`, `loop-verdict`, `loop-orchestrate`, `router`, the catalog, `meta-write-skill`, the adoption guide.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| Skill admission | `validate:skills` rejects any folder without a catalog row | `scripts/validate-skills.cjs` | ride |
| End of a lap | `loop-check` audits the diff, then `loop-ship` | `loop-check` steps | ride |
| Before a change | `loop-plan` step 1 loads the brief | `loop-plan` step 1 | ride |
| `harness-overview` | its test fails for every skill folder not in the overview | the test's folder list | ride; shown in a trial clone to fail on a first system skill |

## Size
M — one rule, two skills, one script with tests.

## Plan
1. The check and fixtures in `scripts/validate-skills.cjs` and its test. Gate: `pnpm test:classify`. Done.
2. The overview test skips `system-*`. Gate: its Vitest run. Done.
3. Protected edits as one patch ([`PROTECTED_EDITS.md`](PROTECTED_EDITS.md)), tried in a scratch clone. Waits for the owner's approval.
4. Apply, sync the mirrors, all gates, decision log, PR.
