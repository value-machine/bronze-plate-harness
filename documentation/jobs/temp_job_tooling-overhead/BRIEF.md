# Brief — tooling-overhead

**Size:** M (three tooling changes; the zero-warning pass refactors five app files and one skill script). Decisions: `documentation/DOC_DECISION_LOG.md` § tooling-overhead.

## Problem

Type-check takes ~8 s per run (pre-commit, Stop hook, CI); `eslint .` carries 20 warnings that nothing stops from growing; the full test suite runs once a week, so a break outside the import graph can stay hidden for days.

## Success check

- `pnpm type-check` runs TypeScript 7 and passes; TypeScript 6 still drives ESLint, gts and dependency-cruiser; `pnpm build` passes.
- `pnpm lint` reports 0 problems and fails on any warning (script, lint-staged, CI via `pnpm lint`); the PostToolUse hook reports warnings.
- `ci.yml` schedule runs nightly; concurrency unchanged.
- No app behavior change: full `pnpm test:run` green, plus a new characterization test for `useAppTasksBacklog` that passed on the old hook before the split.

## In / out

- In: `package.json`, `tsconfig.app.json`, `tsconfig.json`, `eslint.config.js`, `ci.yml`, the two hook scripts, the warning fixes, docs naming these commands.
- Out: `tsconfig.node.json` errors (pre-existing on TS 6 too; not part of `type-check`), `src/config/app-tasks.json` (orchestrator-owned).

## Plan (one phase per change, gate = lint + type-check + related tests)

1. TS 7 alias + paths-only tsconfigs + `type-check` / `build` / `compile` scripts + Stop hook binary resolution (tested).
2. Characterization test for the backlog hook → refactors → `--max-warnings 0` + test-file override + PostToolUse hook warnings.
3. Nightly cron + docs + decision log.

## Notes during development

- Both TS packages ship a `tsc` bin; after install `node_modules/.bin/tsc` is TS 7, so every script names its binary.
- `harness_scan.cjs` lives under protected `.agents/skills/**`; its refactor was asked of the orchestrator before push.
- Foundation signal (not fixed): `tsconfig.node.json` fails on `vite-plugin-dev-tasks.ts`'s `@/` imports (no `paths` there), on TS 6 and TS 7 alike.
