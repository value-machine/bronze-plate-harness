# Brief — git-mode-split

Lap 2 of the harness simplification run. Branch `claude/git-mode-split`.

- **Problem:** `src/config/git-workflow.json` says `model-c`, yet the always-on `git-workflow` rule loaded the Model A and B columns, their branch invariants and the promote triggers in every session, and `loop-ship` read 6 KB of A/B procedure on every ship.
- **Success check:** the `git-workflow` rule holds only the Model C column plus one instruction to read `loop-ship/references/modes-ab.md` when the mode is A or B; every A/B cell, invariant and procedure line is in that file word for word; always-on rules ≤ 44,500 bytes (ratchet lowered).
- **Owner test:** none: rules and skill references only.
- **In scope:** `git-workflow` rule, `loop-ship/references/push-safety.md` (A/B sections move out), new `loop-ship/references/modes-ab.md`, the pointers that named the moved sections.
- **Out of scope (will NOT touch):** the wording of any A/B rule (moved verbatim), `commit-standards.md` (its A/B and all-mode lines are interleaved; left to the skills track), the invariants for every mode, the emergency-main gate.
- **Size:** S.

## Edges

| Area | Loop today | This lap |
|------|-----------|----------|
| Mode table | Three columns, always on | Ride: Model C column stays; A/B columns move, same row names, so `§ Mode behavior table → **row**` pointers still resolve |
| Promote (A/B) | Triggers in the rule, procedure in `push-safety.md` | New home `modes-ab.md` for both |

## Plan

Acceptance test: the ratchet test in `scripts/harness_scan.test.cjs` at the lowered limit (44,500), plus a scripted no-loss check: every table cell and every moved line of main's `git-workflow.md` and `push-safety.md` is found in the branch's `git-workflow.md`, `push-safety.md` or `modes-ab.md`.

1. Build `modes-ab.md` from the rule's A/B columns, A/B invariants, promote triggers and `push-safety.md` §§ Production landing, Model A PR, Branch detail, Promote, Ancestor failure, First promotion bootstrap — gate: no-loss script.
2. Reduce the rule and `push-safety.md` to pointers; update pointers in `loop-ship` SKILL, its port map, `patterns.md`, `onboarding.md`, `DOC_CONTRIBUTING.md` — gate: `pnpm validate:docs`, `pnpm validate:skills`.
3. Lower the ratchet — gate: `pnpm test:classify`, `pnpm format:check`, `pnpm lint`, `node scripts/sync-agent-config.mjs --check`.

## Sizes

| Tier | Before (after lap 1) | After |
|------|-------:|------:|
| `git-workflow.md` | 9,593 | 7,273 |
| Always-on rules (9 files) | 46,113 | 43,793 |
| `push-safety.md` (read on every ship) | 10,210 | 4,318 |
| `modes-ab.md` (read under A/B only) | — | 10,187 |

The report estimated −4 KB always-on; measured −2.3 KB. The Model C cells are the longest in the table, and the pointer lines cost about 0.6 KB.

## Ledger

| # | Instruction (short) | From | Action | Now lives at |
|---|---------------------|------|--------|--------------|
| L1 | Model A and B columns, 13 rows | `git-workflow` § Mode behavior table | relocated | `modes-ab.md` § Mode behavior table (A/B) |
| L2 | "same as A" in the Model C **commit timing** cell | same | rewritten | cell now states the rule itself |
| L3 | A/B branch invariants and forbidden moves | `git-workflow` § Branch invariants | relocated | `modes-ab.md` § Branch invariants (A/B); one-line summary + pointer kept |
| L4 | Promote trigger phrases, "do not open a develop → main PR" | `git-workflow` § Promote to production | relocated | `modes-ab.md` § Promote triggers; phrases and the prohibition also kept in the rule |
| L5 | "For A/B, loop-ship is the SSOT for semver, changelog gate…" | `git-workflow` § Version Control Standards | merged | § Commit and Push Workflow step 2 (pointer to `commit-standards.md`) |
| L6 | "Configuration lives in `.env` only. Onboarding checklist: `app-tasks.json`" | same | cut (stated elsewhere) | `platform` § Environment Variables; `AGENTS.md` § Where things live |
| L7 | Production landing (promote) steps | `push-safety.md` | relocated | `modes-ab.md` § Production landing (promote) |
| L8 | Model A PR procedure | `push-safety.md` § Pull request | relocated | `modes-ab.md` § Pull request (Model A) |
| L9 | Branch detail (A/B), Promote procedure, Ancestor failure, First promotion bootstrap | `push-safety.md` | relocated | `modes-ab.md`, same headings |

MISSING: 0. No-loss script: 214 units (table cells and lines) of main's `git-workflow.md` and `push-safety.md`; 201 found verbatim on the branch, 13 are the reworded pointer lines covered by L2–L6 and the retargeted section pointers.
