# Decisions — trim-always-on

Job: `temp_job_trim-always-on`
Updated: 2026-12-04

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Consent for protected files | closed | Owner approved laps 0–4 with the question tool in the thread's chat | owner | Covers `.claude/rules/**` and the skill lines this lap touches |
| D2 | Budget enforcement | closed | A ratchet: `always_on_budget_bytes` (rules) and `entry_files_budget_bytes` (`AGENTS.md` + `CLAUDE.md`) in `entry-points.yaml`, asserted by `scripts/harness_scan.test.cjs` in `pnpm test:classify` | loop-plan | clear-winner: CI already runs `test:classify`, so no workflow edit. Rejected: gate at 32,768 now (fails every PR until laps 2–3 land); a new CI step (protected workflow for no gain). Amends the "advisory, never blocking" line of harness-skills |
| D3 | Naming F3–F6 | closed | Move to `loop-check/references/naming-extraction.md`; F1–F2 and a one-line trigger naming each F stay always-on | owner | Owner approved "the F3–F6 middle path, not full removal" via the orchestrator. Keeps skill-loop D33 and D56 (triggers live in rules). Rejected: full removal of § Naming from always-on (reverses D33/D56); leaving it (1.5 KB that applies only at rename time) |
| D4 | Where the tooling-artifacts steps live | closed | `documentation/PROJECT-STRUCTURE-VALIDATION.md` § Tooling artifacts | loop-plan | clear-winner: the doc already explains the same `.gitignore` behavior. Rejected: `DOC_CLOUDFLARE_WORKERS.md` (the steps are not Cloudflare-specific) |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-04 — D1, D3 closed (owner); D2, D4 closed via loop-plan (clear-winner)
