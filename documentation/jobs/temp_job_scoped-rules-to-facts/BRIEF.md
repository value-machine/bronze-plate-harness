# Brief — scoped-rules-to-facts

Lap 4 of the harness simplification run. Branch `claude/scoped-rules-to-facts`.

- **Problem:** the four path-scoped rules were 42.7 KB, most of it a Postgres tutorial, generic function-organization advice, text describing another app, and the same checklist stated two or three times. Some samples contradicted the repo (fixed in lap 0). `DOC_RULES_INDEX.md` § Rule Categories restated the `AGENTS.md` catalog and had drifted from the rules again.
- **Success check:** each of the four rules holds only what this repo decides or what a model cannot know (environments and deploy model, scope lines, the new-table checklist, the RLS rules plus the advisor check, the rate-limit design, MCP-first), and every kept instruction is findable from the ledger. `pnpm validate:docs` and `pnpm validate:skills` pass.
- **Owner test:** none: rules and one doc.
- **In scope:** `database`, `cloud-functions`, `project-specific`, `api-integration` rules; `DOC_RULES_INDEX.md`; their catalog rows and pointers.
- **Out of scope (will NOT touch):** the environments and deploy decisions (signals-backend D10), the release validation gate, `.claude/rules/security.md` § Database verification, `loop-plan/references/research-api.md` and `vendor-supabase.md` (skills track).
- **Size:** S.

## Edges

| Area | Loop today | This lap |
|------|-----------|----------|
| Path-scoped rules | Load when a migration, function or service file is touched | Ride: same files and globs, shorter |
| Rules index | Topic map + consistency matrix + add-a-rule steps | Ride: matrix and steps stay; topic map removed (the catalog is the description SSOT) |

## Owner decision

Rate-limit rule (`project-specific`): asked through the orchestrator. The owner picked deletion: the repo has no Edge Functions, no `rate_limits` table and no limiter, so the rule goes until a real limiter exists, and a future lap designs it fresh (D5).

## Plan

Acceptance test: manual script — for each ledger row, the "now lives at" place holds the instruction; plus the tooling gate.

1. Rewrite the four rules from the kept passages — gate: `pnpm validate:docs`, `node scripts/sync-agent-config.mjs --check`.
2. Cut § Rule Categories from the index; fold the path-scoped rules' "Related Rules" footers into the matrix; update catalog rows and the two renamed section pointers — gate: `pnpm validate:skills`, `pnpm test:classify`, `pnpm format:check`, `pnpm lint`.

## Sizes

| File | Before | After |
|------|-------:|------:|
| `database.md` | 18,996 | 3,352 |
| `cloud-functions.md` | 14,218 | 2,824 |
| `project-specific.md` | 6,624 | deleted |
| `api-integration.md` | 2,887 | 1,207 |
| `DOC_RULES_INDEX.md` | 8,140 | 2,598 |
| Total | 50,865 | 9,981 (−80%) |

Always-on rules 37,660 → 37,563 (the dead cross-link in `testing`), ratchet lowered to 37,900; `AGENTS.md` + `CLAUDE.md` 8,683 → 8,441, ratchet lowered to 8,500.

## Ledger

Actions: cut-native (a capable model does this unprompted) · cut-duplicate · cut-foreign (describes another app) · cut-conflict (owner: "everything that conflicts with judgment should just be scrapped") · kept · rewritten.

| # | Instruction (short) | From | Action | Now lives at |
|---|---------------------|------|--------|--------------|
| L1 | Scope line, "do not copy these migrations so this rule will load" | `database` § Overview | kept | `database`, first paragraph |
| L2 | Scope and layer boundaries table | `database` | rewritten | one sentence + pointer to `app-code` and `DOC_TANSTACK_QUERY.md`; "ship the migration first" kept |
| L3 | Environments and migrations | `database` | kept verbatim | same heading |
| L4 | Safe patterns DO / DON'T, good/bad validation samples | `database` § Critical Rules | cut-native | one "replay-safe" bullet; the shipped migration states and follows it |
| L5 | When to use `RAISE EXCEPTION` vs `RAISE NOTICE` | `database` § Error Handling | rewritten | same bullet, one sentence |
| L6 | Migration patterns: function, column, index, policy, enum, trigger, data migration samples | `database` | cut-native | — |
| L7 | `SECURITY DEFINER` + `search_path` | `database` sample | kept | § Writing a migration, with `''` and schema-qualified names |
| L8 | Migration file naming (timestamp, snake_case, descriptive) | `database` | cut-native | — (visible from `supabase/migrations/`) |
| L9 | Testing migrations with `supabase db reset` / `migration up` | `database` § Testing Migrations | cut-conflict | contradicted § Environments ("scratch Postgres first") and signals-backend D8; the Environments text stays |
| L10 | New table checklist | `database` | kept | same heading; "explicit types / NOT NULL" item cut-native; types command names the connector or the CLI |
| L11 | Pre-commit migration checklist; final checklist | `database` | cut-duplicate | the new-table checklist |
| L12 | RLS: subquery for `auth.uid()` / `auth.jwt()`; one permissive policy per role and action; no `FOR ALL` beside per-operation policies | `database` § RLS policy performance | kept, rewritten | same heading, three bullets |
| L13 | RLS samples, `pg_policies` queries, checklist, performance-impact text | same | cut-native | — |
| L14 | (new) run the Supabase advisors after applying | — | added | § RLS policy performance, last bullet (signals-backend D9) |
| L15 | References (Supabase and PostgreSQL doc links) | `database` | cut-native | — |
| L16 | Function locations, `_shared/`, other runtimes, "deploy model applies to `supabase/functions/` only", do not copy the rate-limit helper | `cloud-functions` § Function Location | kept | § Where functions live |
| L17 | Deployment model (one project, manual deploy, no rollback, staging) | `cloud-functions` § Critical Context | kept | § Deployment model |
| L18 | "Deploy functions yourself and verify" | `AGENTS.md` (pointer to this rule) | kept | § Deployment model, last bullet |
| L19 | Required use cases (security-critical, server-only, system events) | `cloud-functions` § When to Use | kept, rewritten | § When to use an Edge Function |
| L20 | "Avoid Edge Functions for" (aggregation, user-initiated, transformations, notifications), four bad/good pairs | same | rewritten | one sentence in the same section |
| L21 | "Existing functions" list (gamma-generate, tool-execute, …), "Current app architecture" (OpenRouter, conversations), "Examples from this project", migration path | `cloud-functions` | cut-foreign | — |
| L22 | Atomic-operations sample | `cloud-functions` § Pattern | cut | "atomic work goes through an RPC or a single SQL statement" (the sample was fixed in lap 0 and is no longer needed) |
| L23 | Decision framework questions; summary | `cloud-functions` | cut-duplicate | § When to use an Edge Function |
| L24 | Organize by business capability; why; good/bad samples | `cloud-functions` § Organization | cut-native | "one folder per business capability" kept in § Where functions live |
| L25 | Testing strategy; "no staging in any mode" | `cloud-functions` § Testing Strategy | rewritten | § Testing and release; the "no staging in any mode" line contradicted the isolated-staging lines and is dropped |
| L26 | Release validation gate | same | kept verbatim | § Testing and release (`testing` rule repointed) |
| L27 | "SSOT: testing.md" lines | same | cut | circular: `testing` § Edge Functions testing names this rule as the policy home |
| L28–L34 | The whole rate-limit rule: scope, `rate_limits` storage, service-role access, helper shape and steps, call order, fail open / fail closed, what to limit and suggested limits | `project-specific` | deleted (owner decision D5) | — . Recoverable from git (`git show 932caeb:.claude/rules/project-specific.md`); a future lap designs the limiter fresh |
| L34b | "Do not copy the rate-limit helper into `cloud-functions/`" | `cloud-functions` § Function Location | rewritten | one line saying no limiter and no rule exist yet |
| L34c | Dead cross-link to `patterns.md` § "Failing test loop" (the section never existed) | `testing` § Test Authority | cut | — (routed from the skills track) |
| L35 | "Related Rules" footers | all four rules | cut-duplicate | `DOC_RULES_INDEX.md` § Consistency Check Matrix (rows extended) |
| L36 | Principles 1, 3, 5 (read docs, don't trust stale docs, never assume shapes) | `api-integration` | rewritten | principle 2, one statement |
| L37 | MCP-first with fallback states | `api-integration` | kept | principle 1 |
| L38 | POC before full code | `api-integration` | kept | principle 3 |
| L39 | Pointer to the procedure, stated twice | `api-integration` | cut-duplicate | first paragraph, once |
| L40 | § Rule Categories (per-rule topic bullets, "Related to" lines) | `DOC_RULES_INDEX.md` | cut-duplicate | `AGENTS.md` § Rules catalog (description SSOT) and each rule's own headings |

MISSING: 0. Not verified by script: this lap rewrites prose, so the check is the manual read of each row.
