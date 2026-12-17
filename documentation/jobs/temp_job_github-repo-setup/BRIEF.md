# Brief — One command sets a new repo's GitHub settings

Task: owner board card `backlog--fork-setup` (no app-tasks row; orchestrator-owned) · Lap: temp_job_github-repo-setup · Harness: v0.44.0

## Problem
In a fork the owner set the merge options and the `main` ruleset by hand, and CI never started; GitHub copies none of this to a fork or template copy, so every new repo pays it.

## Success check
`node scripts/setup-github-repo.cjs --check` lists every difference between a repo and the Model C rows of the mode table and writes nothing; without `--check` a second run writes nothing.

## Owner test
none — tooling, a skill reference and docs; nothing shows in the app.

## In scope
- `scripts/setup-github-repo.cjs` (+ `node:test`), `pnpm setup:github` / `setup:github:check`.
- Onboarding § Fork + clone gate recommends "Use this template"; § Branch workflow gate runs the script, hands over one command on a rights failure, and no longer blocks building.
- README, DOC_CLOUDFLARE_WORKERS, DOC_CONTRIBUTING point to that one home.

## Out of scope
- Will NOT do: an organization-level ruleset — excluded (owner).
- Will NOT do: A/B rulesets by script — the script prints that `modes-ab.md` applies.
- Will NOT touch: this repo's or any fork's live settings; `.claude/rules/**`; `.github/workflows/**`; `src/config/app-tasks.json`.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| Onboarding gates | § Branch workflow gate lists settings, owner clicks, gate blocks | same section | ride |
| Repo scripts | `validate-git-workflow.cjs` is the single mode reader | new script calls it | new — no script wrote GitHub settings |

## Size
S — one script with tests, one skill reference, three docs.

## Decisions
DECISIONS.md D1–D6. Claim check: inline (the GitHub facts were read from docs.github.com by a subagent; repo facts from `gh api`).
