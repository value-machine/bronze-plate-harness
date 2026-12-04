# Decisions — harness-fix-errors

Job: `temp_job_harness-fix-errors`
Updated: 2026-12-04

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | brief | closed | Building: corrections to harness text that is wrong against the repo (lap 0 of the simplification run). Not: any cut, move or shortening (laps 1–10). Size: XS. | loop-refine | Success check: each corrected line matches the file, config or decision it cites (list in § Plan), and `pnpm validate:skills`, `pnpm validate:docs` and `node scripts/sync-agent-config.mjs --check` pass · Owner test: none: rules and skills only, nothing to see in the app · Edge: harness (rules, skills) — ride |
| D2 | Consent for protected files | closed | Owner approved laps 0–4 with the question tool in this thread's chat ("Yes, laps 0-4"), after approving laps 0–10 in the orchestrator chat | owner | The relayed yes alone was not used: the thread asked again in its own chat before the first edit |
| D3 | `format:check` severity in the tooling gate | closed | Blocker, listed as a normal gate item | loop-refine | clear-winner: `.github/workflows/ci.yml` runs it in the required `test` job. Rejected: keep "optional / Warning" (sends the lap into a red CI round) |
| D4 | Immutable-sort tip | closed | Copy-then-sort is the correct form; `.toSorted()` named as not available | loop-refine | clear-winner: `tsconfig.app.json` `lib` is ES2020. Rejected: raise `lib` to ES2023 (a config change outside this lap, protected file) |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-04 — D1, D3, D4 closed via loop-refine (clear-winner); D2 closed (asked, owner)

## Plan

Acceptance test: manual script — for each row, open the cited source and confirm the corrected line agrees with it; then run the gate.

1. `.claude/rules/cloud-functions.md`: drop the `supabase.raw()` sample (no such method in supabase-js), use `getSupabase` from `@/shared/services/supabaseService`; "ships no `supabase/` folder" → "no Edge Functions yet" (`supabase/migrations/` exists).
2. `.claude/rules/database.md`: `search_path = public` → `''` (the shipped migration uses `''` on all three functions).
3. `loop-check/references/rule-audit.md`: `format:check` is required, severity Blocker (D3).
4. `loop-plan/evals/xs-plan-writes-failing-test-first/case.yaml`: expected outcome names `DECISIONS.md` § Plan (xs-fast-lane D2); the grader already did.
5. `loop-check/SKILL.md` Out row: § Report format belongs to the `impl` summary; gate mode points at § Output (review-ends-in-fixes D1).
6. `spec-load-context/references/context-checklist.md`: stale feature list (`setup` does not exist) and provider order (`ColorModeProvider` is outermost) replaced by "read it".
7. `meta-intake-harness/references/intake.md`, `meta-audit-harness/references/coherence-audit.md`: harness-skills D18 was one job's consent; both now point at `agent-behavior` § Protected Files.
8. `spec-optimize-performance/references/optimization-levels.md`: `__tests__/` → colocated tests (`testing` rule).
9. `spec-optimize-performance/rules/js-tosorted-immutable.md`: D4.
10. `loop-check/references/component-lens.md`: `npm run` → `pnpm`; no Storybook in this repo.
11. `loop-plan/references/modularity-scores.md`: MUI / Airtable → Radix / Supabase (`scripts/modularity-report-lib.cjs` `STACK_SLOTS`); dead job pointer dropped.
12. `loop-backlog/references/signal-adapter.md`: ranking is step 4; `spec-debug-runtime/references/patterns.md`: exit-code patterns live in `DOC_WINDOWS_SHELL.md`.

Gate: `pnpm validate:skills`, `pnpm validate:docs`, `node scripts/sync-agent-config.mjs --check`, `pnpm test:classify`, `pnpm format:check`.
