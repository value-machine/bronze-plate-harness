# Brief — src-scoped-rule

Lap 3 of the harness simplification run; also the backlog task "Path-scope src-only guidance into its own rule" (context-cost audit R10). Branch `claude/src-scoped-rule`.

- **Problem:** guidance that only matters when working in `src/` (layer criteria, placement edge cases, feature granularity, TanStack mutation default, TypeScript, reuse, styling scope, complexity, API troubleshooting) loaded in every session, including harness, docs and migration work.
- **Success check:** that guidance is in `.claude/rules/app-code.md` with `paths: ["src/**"]`, word for word; the always-on rules are ≤ 38,200 bytes (ratchet lowered); every reference to a moved section points at the new rule.
- **Owner test:** none: rules and pointers only.
- **In scope:** new `app-code` rule; `architecture`, `code-style`, `debugging` rules; `AGENTS.md` catalog; `DOC_RULES_INDEX.md`; pointer updates.
- **Out of scope (will NOT touch):** the wording of the moved sections; folder meanings, path aliases, proactive design checks and naming, which stay always-on; `src/config/app-tasks.json` (the orchestrator archives the task).
- **Size:** S.

## Edges

| Area | Loop today | This lap |
|------|-----------|----------|
| Placement and code guidance | Always on, in three rules | New path-scoped rule; one always-on paragraph in `architecture` names it, keeps the import direction and "one feature = one bounded concept", and says to read it before planning new `src/` files |
| `loop-check` rule selection | Path-scoped rules whose `paths:` match a changed file (`rule-audit.md` § Modes) | Ride: `app-code` is selected for any `src/` diff without a change to the skill |

## Plan

Acceptance test: the ratchet test at 38,200 bytes, plus a scripted no-loss check: every line of main's `architecture.md`, `code-style.md` and `debugging.md` is in the branch's copies or in `app-code.md`.

1. Build `app-code.md` from the moved sections; leave stubs — gate: no-loss script.
2. Retarget references (rules, skills, docs, `featureBudgets.config.cjs` comment); catalog row and rules-index section — gate: `pnpm validate:docs`, `pnpm validate:skills`, `node scripts/sync-agent-config.mjs --check`.
3. Lower the ratchet — gate: `pnpm test:classify`, `pnpm format:check`, `pnpm lint`.

## Sizes

| Tier | Before (after lap 2) | After |
|------|-------:|------:|
| Always-on rules (9 files) | 43,793 | 37,660 |
| `app-code.md` (loads with `src/` files) | — | 6,985 |

Since the run started: always-on rules 50,498 → 37,660 (−25%). The 32,768 target is not reached; what remains is the stop list, consent gate, Model C table, naming rule and the proactive checks.

## Ledger

| # | Instruction (short) | From | Action | Now lives at |
|---|---------------------|------|--------|--------------|
| L1 | Code placement (layer criteria, barrels, helper extraction, decision order) | `architecture` § Code placement | relocated | `app-code` § Code placement. Import direction also kept always-on |
| L2 | Edge-case placement (13 bullets) | `architecture` § Edge-case placement | relocated | `app-code` § Edge-case placement |
| L3 | Feature granularity, agent obligation, budgets, cross-feature imports | `architecture` § Feature granularity | relocated | `app-code` § Feature granularity. "One feature = one bounded domain concept" also kept always-on |
| L4 | TanStack optimistic default | `architecture` § Plain optimistic | relocated | `app-code`, same heading |
| L5 | TypeScript; reuse and extraction; styling scope; complexity | `code-style` | relocated | `app-code`, same headings |
| L6 | API troubleshooting, pagination hint | `debugging` § API Troubleshooting | relocated | `app-code` § API Troubleshooting |

MISSING: 0. No-loss script: 113 lines of the three rules; 111 verbatim on the branch, 2 are the retargeted `§ Feature granularity` pointer and the `Edge-case placement` heading level.
