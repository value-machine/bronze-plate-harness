# Brief — trim-always-on

Lap 1 of the harness simplification run (report: owner's artifact "Harness Simplification Audit"). Branch `claude/trim-always-on`.

- **Problem:** the nine always-on rules were 50,498 bytes against a 32,768-byte budget that nothing enforced; part of that text is what a capable model does unprompted, is enforced by lint or validators, or is stated twice.
- **Success check:** always-on rules ≤ 46,600 bytes and `AGENTS.md` + `CLAUDE.md` ≤ 8,700 bytes, and `pnpm test:classify` fails when either grows past its ratchet. Every removed or moved instruction has a ledger row below (MISSING = 0).
- **Owner test:** none: rules, docs and one test; nothing to see in the app.
- **In scope:** `AGENTS.md`, `agent-behavior`, `architecture`, `code-style`, `debugging`, `file-placement`, `platform`, `testing` rules; the ratchet (manifest + test); naming F3–F6 to an on-demand reference with a one-line trigger left in the rule.
- **Out of scope (will NOT touch):** the stop list, how to ask, turn ending, the protected-file list and its consent requirement (wording only), naming F1–F2, the git mode table (lap 2), src-only guidance (lap 3), path-scoped rules (lap 4), skills beyond the one new reference and two pointer lines.
- **Size:** S.

## Edges

| Area | Loop today | This lap |
|------|-----------|----------|
| Always-on rules | Loaded in full in every session | Ride: same files, shorter |
| `harness_scan` budget | Reported, exit 0 always | Ride: test asserts the scan's `overBudget` is false |
| Naming F3–F6 | In `code-style` § Naming | New reference `loop-check/references/naming-extraction.md`; trigger stays in the rule |

## Plan

Acceptance test: `scripts/harness_scan.test.cjs` — two new tests ("should keep the always-on rules within the ratchet…", "should keep AGENTS.md and CLAUDE.md within the ratchet…"). Written after the trim, not before it: main's sizes (50,498 / 9,314 bytes) are over the ratchets (46,600 / 8,700), so both tests fail on main's rule text and pass on this branch.

1. Trim the rules and `AGENTS.md` per the ledger — gate: `pnpm validate:docs`, `node scripts/sync-agent-config.mjs --check`.
2. Move F3–F6 and the tooling-artifacts steps to their on-demand homes; update the pointers — gate: `pnpm validate:skills`, `pnpm validate:structure`.
3. Ratchet in `entry-points.yaml`, tests, `meta-audit-harness` step 2 — gate: `pnpm test:classify`, `pnpm format:check`, `pnpm lint`.

## Sizes

| Tier | Before | After |
|------|-------:|------:|
| Always-on rules (9 files) | 50,498 | 46,113 |
| `AGENTS.md` + `CLAUDE.md` | 9,314 | 8,575 |
| Total | 59,812 | 54,688 (−8.6%) |

The report estimated −7 KB for this lap; the measured cut is −5.1 KB, because the pointers and one-line triggers that keep each instruction findable cost about 2 KB.

## Ledger

Actions: cut-inferable · merged · shrunk-enforced · relocated · rewritten.

| # | Instruction (short) | From | Action | Now lives at |
|---|---------------------|------|--------|--------------|
| L1 | Stack list (Vite 8, React 19, …) | `AGENTS.md` § Project | cut-inferable | `package.json` |
| L2 | "Always read before edit" | `AGENTS.md` § Defaults | cut-inferable | — (edit tools require it) |
| L3 | "Run `pnpm validate:structure` if creating files in unfamiliar locations" | same | merged | `file-placement` § Before creating a file, step 1 |
| L4 | Layer-consistency default: cues file, size-M stop | `AGENTS.md` § Defaults | merged | `architecture` § Layer consistency (pointer kept in `AGENTS.md`) |
| L5 | `file-placement` catalog description | `AGENTS.md` § Catalog | rewritten | same row, shorter |
| L6 | Success validation, three bullets | `agent-behavior` § Success Validation | rewritten | same section, one paragraph; all three obligations kept |
| L7 | Protected files: stop, ask with the question tool, wait for explicit approval of the specific change, then make it yourself | `agent-behavior` § Protected Files 1 | rewritten | same item, one sentence; no obligation dropped |
| L8 | Never assume consent (obvious fix; inside the loop; all protected files) | same, item 3 | rewritten | same item, one sentence |
| L9 | Example option texts ("Add X to .gitignore?") | same, item 1 | merged | item 4 Examples |
| L10 | Heavy-operation trigger list and fix list (index, pagination, virtualization, memoization, …) | `architecture` § Performance cost risk | cut-inferable | short trigger list kept; method in `spec-optimize-performance` |
| L11 | Estimate → cheaper option first → record trade-off → never ship the expensive path silently → ask only on the stop list | same | rewritten | same section, one paragraph |
| L12 | "Report the violation, explain what the rule protects" | `architecture` § Changing architecture rules | cut-inferable | "fix the code" kept; the never-edit list and the warn-and-confirm step unchanged |
| L13 | Feature README staging, `docs/*.md` approval, temp plan folders | `architecture` § Architecture docs | merged | `file-placement` § Documentation placement (pointer) |
| L14 | Naming F3–F6 and the four extract/rename steps | `code-style` § Naming | relocated | `loop-check/references/naming-extraction.md` (verbatim); trigger line with each F in one clause stays in the rule; `rule-audit` § Category naming reads it |
| L15 | camelCase / UPPER_SNAKE / PascalCase, interfaces vs types | `code-style` § Naming, Syntax | cut-inferable | — |
| L16 | No `any`; catch as `unknown`; `void` for un-awaited promises | `code-style` § TypeScript | shrunk-enforced | ESLint (`no-explicit-any`, `no-floating-promises` are errors); the disable-with-justification and `void` lines kept |
| L17 | Import order (external first, then `@/`) | same | cut-inferable | — (`@/` alias rule stays in `architecture`) |
| L18 | Complexity thresholds (10 / 15 / 4 / 100 / 15) | `code-style` § Complexity | shrunk-enforced | `eslint.config.js`; "3 parameters → options object" kept |
| L19 | Production log switch | `debugging` § Logs | rewritten | same section, one line |
| L20 | Request / response logging lists | `debugging` § API Troubleshooting | rewritten | same section, one line (redaction and "ask the user for these logs" kept) |
| L21 | Round-number responses → suspect pagination | `debugging` § Filtering and Pagination | merged | `debugging` § API Troubleshooting, second bullet |
| L22 | Procedure / pattern-library SSOT lines, "this file owns…" | `debugging` § Scientific method debugging | rewritten | same section, one line. "Updated from `loop-ship`" dropped: superseded by coherence-audit A9 |
| L23 | "Say what was verified…; the owner confirms the fix" | same | merged | `agent-behavior` § Success Validation; `spec-debug-runtime` SKILL |
| L24 | File move steps 1–4 and the no-husk rule | `file-placement` § File moves and renames | rewritten | same section, one paragraph |
| L25 | Tooling artifacts steps 1–3 | `file-placement` § Tooling artifacts | relocated | `documentation/PROJECT-STRUCTURE-VALIDATION.md` § Tooling artifacts (verbatim); trigger kept; `DOC_CLOUDFLARE_WORKERS.md` repointed |
| L26 | "When changing this rule, check…" | `file-placement` § Related | merged | `DOC_RULES_INDEX.md` § Consistency Check Matrix, `file-placement` row |
| L27 | Hidden files; restart list | `platform` | rewritten | same file, two lines |
| L28 | Testing documentation SSOT | `testing` | merged | `testing` § Runner selection, last bullet |
| L29 | When to use TDD, two lists | `testing` § When to use TDD | rewritten | same section, two bullets; every case kept |
| L30 | "Budget findings are advisory, never blocking" | `meta-audit-harness` SKILL step 2 | rewritten | ratchet enforced in `pnpm test:classify` |

MISSING: 0.
