# Brief — The template works without any GitHub setting

Size: S · Owner test: none (the owner's board pick "Template zonder GitHub-instellingen", 2026-12-17, is the Pass and the consent for the rule, skill and workflow edits)

## Problem

Onboarding and the loop hand the owner GitHub work (a `main` ruleset with required `test` / `pr-title`, merge options, auto-delete, enabling Actions on a fork). Cloud sessions cannot write repo settings (proxy HTTP 403 "Repository settings writes are not permitted through this proxy"), so it always became a job card with clicks or a terminal command. The owner requires that nobody ever clicks in GitHub.

## Success check

- No rule, skill or doc requires a GitHub setting or ruleset, or hands the owner a GitHub click.
- One SSOT (`.claude/rules/git-workflow.md` § Guarding `main`) says how the agent guards `main`: merge API only, squash, `commit_title` = PR title + ` (#N)`, pinned head SHA, green checks on that head, title checked by the agent, owner's Pass where there is an owner test; checks that never start are dispatched by hand.
- `pnpm setup:github` stays as an optional extra for a local admin session; nothing waits on it.
- Always-on rules stay within the `entry-points.yaml` ratchet; `pnpm test:classify` and `sync-agent-config --check` pass.

## Scope

In: `git-workflow` rule, `loop-ship` (SKILL, `push-safety.md`, `modes-ab.md`), `loop-verdict`, router `loop-map`, `loop-backlog/references/onboarding.md`, README, `DOC_CLOUDFLARE_WORKERS.md`, `DOC_CONTRIBUTING.md`, workflow comments, setup script header, decision log.
Out: this repo's own `main` ruleset (unchanged; cloud sessions cannot write settings); `src/config/app-tasks.json` (orchestrator).

## Plan

1. Rule: mode table rows (`main` guard, fork setup, production, CI watcher, invariants) and a new § Guarding `main`.
2. `push-safety.md` § Merge: the commands (dispatch, check-run read on the head SHA, title pattern, merge call, branch delete).
3. Pointers from loop-ship, loop-verdict, loop-map, onboarding, modes-ab, docs; setup script made optional.
4. Decision log `## no-github-clicks`; sync mirrors; tests.
