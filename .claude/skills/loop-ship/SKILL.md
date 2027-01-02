---
name: loop-ship
description: >-
  Ships the checked lap without asking: cleans up debug leftovers, commits with the repo's
  message and version rules, pushes the lap branch, opens the PR with its preview link per the
  git-workflow mode, and drives CI to green. Under Model C it then merges without asking and checks
  that the live app serves the change; under Model A/B it promotes only on the owner's Pass. Use when loop-check has passed, when the
  owner says "ship it", "commit and push", "open the PR", "/finish", "/push", or asks to land
  everything on one checkout (bundle mode). Not for testing or judging the result (use loop-verdict).
---

# loop-ship

When this skill is done, the lap is committed, pushed, open as a PR with a working preview, and CI is green. Under Model C it is also merged and live: "may I merge?" is never a question, because waiting for that answer stops the work and the owner tests the live app anyway (live-test D1). Under Model A/B nothing reaches production until the owner's Pass.

## Edges

| Field | Value |
|---|---|
| In | Lap branch working tree, check summary, `src/config/git-workflow.json` mode, `git-workflow` rule § Mode behavior table |
| Out | Commits, pushed branch, PR (title + body with the check summary), preview link, green CI; the merge and its live check (C); promote on Pass (A/B) |
| Calls | always → [`references/commit-standards.md`](references/commit-standards.md), then [`references/push-safety.md`](references/push-safety.md) · if the mode is `model-a` or `model-b` → [`references/modes-ab.md`](references/modes-ab.md) · if the tree shows another thread's work → [`references/concurrency.md`](references/concurrency.md) · if CI fails → [`spec-debug-runtime`](../spec-debug-runtime/SKILL.md) · when CI is green → [`loop-verdict`](../loop-verdict/SKILL.md) · once the lap has landed → [`meta-intake-harness`](../meta-intake-harness/SKILL.md) (template check) |
| Called by | [`router`](../router/SKILL.md), [`loop-check`](../loop-check/SKILL.md), [`loop-verdict`](../loop-verdict/SKILL.md), [`loop-orchestrate`](../loop-orchestrate/SKILL.md) |
| Next | [`loop-verdict`](../loop-verdict/SKILL.md) |
| Owner stops | None, except concurrency smoke ([`references/concurrency.md`](references/concurrency.md)), protected-file fixes for a failing hook, and an unplanned MAJOR bump |

## Steps

1. **Clean up.** Remove temporary instrumentation and redundant code the lap left behind. Debugging logs stay until the owner's Pass; `loop-verdict` step 3 then has them removed (`debugging` rule § Logs, [`greenfield-sweep.md`](../loop-check/references/greenfield-sweep.md)). If the lap fixed a bug through debugging and the insight is reusable at the level of a **bug class**, flag it as a lesson for [`meta-learn-lessons`](../meta-learn-lessons/SKILL.md), which writes the `spec-debug-runtime/references/patterns.md` entry after the owner's yes (a protected file; pattern shape and quality gate at the top of [`spec-debug-runtime/references/patterns.md`](../spec-debug-runtime/references/patterns.md)).
2. **Smoke check.** If `git status` or the diff shows files outside the lap, or changes between two fresh reads, follow [`references/concurrency.md`](references/concurrency.md).
3. **Commit** per [`references/commit-standards.md`](references/commit-standards.md): version and changelog only where the mode's **version source** says so (A/B); the backlog JSON files always included when changed. **Archive in this commit** every task the lap completes (the lap's task, any Change feedback tasks, and the `Foundation:` tasks the brief absorbed): remove it from `src/config/app-tasks.json` and append `{ title, description, status: "done" }` to `src/config/app-tasks-archive.json`. The PR is then ready to merge as it stands, whoever merges it; if it never lands, the task stays open on the default branch (merge-is-pass D1). Append the lap's closed `DECISIONS.md` rows to [`documentation/DOC_DECISION_LOG.md`](../../../documentation/DOC_DECISION_LOG.md) under `## <lap-slug> — <branch>` (newest first) in the same commit, so the lap folder can go without losing the why. The folder itself stays until the lap has its verdict (the router and a Change round read it); [`loop-backlog`](../loop-backlog/SKILL.md) step 3 removes it then. **Write the lap's leftover debt** in the same commit: each debt signal in `BRIEF.md` § Foundation signals or **Notes during development** that the lap didn't fix becomes a `Foundation:` task in `src/config/app-tasks.json` ([`loop-plan/references/debt-signals.md`](../loop-plan/references/debt-signals.md) § What happens next), so nothing noticed is lost with the lap folder. Fix hook failures, never `--no-verify`.
4. **Push** per [`references/push-safety.md`](references/push-safety.md): clean tree, up to date with the remote, full `pnpm lint`, then push the lap branch.
5. **Open the PR** per the mode table's **how work lands**, **CI watcher** and **Stop 2 surface** rows (`git-workflow` rule § Mode behavior table, § Pull requests): Model C opens the PR the Claude Code default way, Model B reports the commit URL instead of a PR. Model A's procedure (base `develop`, `baseRefName` check, squash to `develop` on green) is [`references/modes-ab.md`](references/modes-ab.md) § Pull request (Model A).

   **Open question?** If the lap's `DECISIONS.md` still has an Open row, or a protected-file consent hasn't been given, ask it now (its decision card, or chat without artifacts) and keep the change unmergeable until the owner answers: under C open the PR as a draft and mark it ready after the answer; under A don't merge to `develop`; under B don't push. An open question reaches the owner as a board card or, without artifacts, by the question tool (`agent-behavior` rule § How to ask), so a mergeable PR must hold nothing still waiting on them (merge-is-pass D4).

   In the template repo, a fix to something its projects already copied is made in the source they copy, and the PR body says how existing projects get it.

   Take the preview URL from the Cloudflare bot comment (`documentation/DOC_CLOUDFLARE_WORKERS.md`).
6. **Drive CI to green.** Watch per the mode table's **CI watcher** row (`git-workflow` rule § Mode behavior table). If no check starts on the PR head within minutes, dispatch CI yourself ([`references/push-safety.md`](references/push-safety.md) § Merge, step 2). A red check is this lap's to fix once you've confirmed your lap broke it (Model B: the commit list `ci:wait` prints on exit 1). Re-run once only for a pre-test failure (checkout, install, runner loss).
7. **Merge (Model C), without asking.** A [`loop-orchestrate`](../loop-orchestrate/SKILL.md) thread stops at green and reports; the orchestrator runs this step.
   1. **Try it yourself first:** with a browser at hand, walk the owner-test steps on the PR preview. What fails is fixed on the branch; what you couldn't try is named in the handoff (live-test D6). A preview that isn't there doesn't hold the merge.
   2. **Merge** on green CI per [`references/push-safety.md`](references/push-safety.md) § Merge, which also deletes the merged branch. What may still hold it: `git-workflow` rule § Guarding `main`. Nothing else is committed before the merge (the task was archived in step 3) and nothing to the merged branch afterwards. The next lap starts from `origin/main` and pushes with a plain push. If the merged branch could not be deleted, never force-push: use a new branch name (no-github-clicks D5).
   3. **Check that it is live** per [`references/push-safety.md`](references/push-safety.md) § Live check, also when the owner merged the PR. Until that passes, the owner isn't asked to test.
8. **Hand off** to [`loop-verdict`](../loop-verdict/SKILL.md) with the link of the mode table's **Stop 2 surface**. **Model A/B:** called back on a Pass, promote per [`references/modes-ab.md`](references/modes-ab.md) § Production landing.

   **Template check,** after the handoff: [`template-update.md`](../meta-intake-harness/references/template-update.md) § Check after each lap. A due update is the next lap, ahead of `loop-backlog`.


## Examples

**Example 1 — Model C**
Input: lap `tasks-csv-export`, check clean.
Output: commit `feat: Export tasks as CSV` with a body; push `feat/tasks-csv-export`; PR to `main` with the check summary; Cloudflare preview link from the bot comment; CI green → the export tried on the preview → merged without a question → the live app serves it → loop-verdict.

**Example 2 — red CI**
Input: CI `test` fails on a timezone-dependent assertion.
Output: [`spec-debug-runtime`](../spec-debug-runtime/SKILL.md) finds that the test assumes local time. Fix the test setup (no skip, no quarantine), push, CI green → merge.

## Output

```text
Shipped: <PR link | commit link (Model B)> · CI: green · <merged, live (C) | on develop (A/B)> · to test: <Stop 2 surface link> · Next: loop-verdict
```

## Not for

| Case | Use |
|---|---|
| Auditing the change | [`loop-check`](../loop-check/SKILL.md) |
| Owner test, Pass / Change / Drop | [`loop-verdict`](../loop-verdict/SKILL.md) |
| Fixing a red check whose cause is unknown | [`spec-debug-runtime`](../spec-debug-runtime/SKILL.md) |
