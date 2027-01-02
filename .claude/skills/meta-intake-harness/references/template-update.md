# Template update

Read by [`meta-intake-harness`](../SKILL.md). Takes over what the template improved since this project was made or last updated, and keeps the project's own changes. Needs git and nothing else, so any agent can run it.

The template is `template.repository` in `package.json`, or `https://github.com/value-machine/bronze-plate-harness` when that is missing. Updates follow its `main`, not its releases.

**Follow the template's copy of this file, not the project's** (after step 1: `git show $NEW:.agents/skills/meta-intake-harness/references/template-update.md`). It is newer, and a project that has no copy yet takes the same route.

## Check after each lap

[`loop-ship`](../../loop-ship/SKILL.md) step 8 runs this, so the owner never has to mention updates. In the template itself (`origin` is the repository in `template.repository`), follow § Look at the projects instead. Read the template's newest commit: `git ls-remote <template repository> refs/heads/main`. An update is due when `template` in the `package.json` that just landed names that commit neither as `commit` nor as `skipped`. Say nothing and go on when:

- `template.follow` is `false`;
- the template can't be reached;
- the owner's last answer (`template.answered`; without one, the date of the project's first commit, after `git fetch --unshallow origin` in a shallow clone) is less than 7 days old;
- the pull request of an earlier update is still open (it waits as it is; a newer template comes after its answer), or the owner closed the one for this commit;
- no shared file changed: after steps 1–2 without the new branch, `git diff --quiet <template.skipped, otherwise $OLD> $NEW -- <the paths of step 3>` finds nothing. Look at this one last. Nothing is recorded; the next lap compares again.

A due update is the next lap, with the steps below as its brief and plan. The owner first gets the test of the lap that landed; the update's question comes later and on its own.

**Too far apart:** when a due update ends step 2 with an estimate, or step 4 starts with more than 20 collided files and `OLD` is right, undo it. On the same branch, set `template.follow` to `false` and add the backlog task `Catch up with the template`, land that, and tell the owner in one line. The catch-up follows the steps below when the owner picks it.

## Steps

The commands are bash. If your shell forgets variables between calls, write the two hashes out.

1. **Fetch.** On a new branch from the up-to-date default branch, with a clean tree:

   ```bash
   git rev-parse --is-shallow-repository   # true: git fetch --unshallow origin
   git fetch --no-tags <template repository> main && NEW=$(git rev-parse FETCH_HEAD)
   ```

2. **Find the template commit this project has** (`OLD`). The first line that gives one:
   - `template.commit` in `package.json`;
   - the newest earlier update made by hand: a commit title or note that names a template commit (`git log --oneline -i --grep plate-harness`);
   - the project's first commit, whose files are an exact copy of one template commit:

     ```bash
     TREE=$(git rev-parse "$(git rev-list --max-parents=0 HEAD | tail -1)^{tree}")
     git log --format='%T %H' $NEW | grep "^$TREE"
     ```

   - a copy made with Fork: `git merge-base HEAD $NEW`. The rest of the route is the same;
   - none of these: the template commit whose `.agents`, `.claude` and `scripts` differ least from the project's (`git diff --shortstat <commit> HEAD -- .agents .claude scripts`). Say in the question and the pull request that it is an estimate.

   `OLD` equals `NEW`: nothing to do, stop here.

3. **Merge the shared files.** This makes one temporary commit that holds only the template's changes to shared files, and applies it:

   ```bash
   export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/template-index"
   git read-tree $OLD
   git restore --source=$NEW --staged -- .agents .claude/rules .claude/settings.json .claude-plugin .github .husky plugins scripts tests \
     AGENTS.md CLAUDE.md ARCHITECTURE.md 'documentation/DOC_*.md' documentation/PROJECT-STRUCTURE-VALIDATION.md \
     documentation/jobs/harness/entry-points.yaml src/features/tasks src/pages/tasks package.json agent-sync.config.json \
     skills-lock.json release-please-config.json .dependency-cruiser.cjs .dependency-cruiser-baseline.json \
     .editorconfig .gitattributes .gitignore .node-version .prettierrc.json eslint.config.js eslint.ignores.js \
     featureBudgets.config.cjs projectStructure.config.cjs 'tsconfig*.json' 'vite*.ts' \
     ':!documentation/DOC_APP_VISION.md' ':!documentation/DOC_OWNER_PREFERENCES.md' ':!documentation/DOC_DECISION_LOG.md'
   UPDATE=$(git commit-tree $(git write-tree) -p $OLD -m "template update")
   unset GIT_INDEX_FILE
   git cherry-pick --no-commit $UPDATE   # "could not apply" only means there are collisions
   ```

4. **Combine the collisions** (`git diff --name-only --diff-filter=U`) per § Collisions.
5. **Finish the files.** In `package.json`, put back the project's name, version and license, and set `template` to the repository, `commit` (the full `NEW`) and `answered` (today's date); `skipped` and `follow` go. Run `pnpm install`, which rebuilds the lockfile from the merged `package.json`, then `node scripts/sync-agent-config.mjs` for the generated `.claude/skills` and `.cursor/rules`. Stage everything.
6. **Check** that the project's own lines survived: read `git diff $OLD HEAD -- <file>` for each shared file the project had changed, and find each change back in the result, without template text that now says the opposite. Then run every check in the merged `ci.yml`, plus `pnpm validate:docs` and the full `pnpm test:run`. A failure is fixed in this update, never by loosening a check. Over the size limit for always-on rules: shorten or path-scope the project's own lines; if that would lose meaning, raising the project's limit is part of the question in step 8. After the last fix, sync the mirrors and stage again.
7. **Ship it as a draft:** one pull request, on its own, through [`loop-ship`](../../loop-ship/SKILL.md), which keeps a change with an open consent unmergeable (its step 5; a project that lacks it: its own way). Other work goes on while it waits. Title `chore: Update the harness to template <short NEW>`. The body lists the combined files, the files the project had removed, and what the template changed outside § Shared files (`git diff --stat $OLD $NEW`), which was not taken. Undoing the update is reverting that pull request.
8. **Ask the owner once** (`.claude/rules/agent-behavior.md` § How to ask), in plain words: what they will notice, which of their own changes were combined and how, any new dependency, and then the protected files that change, a few words per group. Nothing is merged before the answer:
   - **Take it over:** bring the branch up to date with the default branch (conflicts: § Collisions) and `answered` to today, and merge on green. This yes covers this update only.
   - **Skip this one:** revert the update on its branch, so that only `template.skipped` (the full `NEW`) and `template.answered` (today) change in `package.json`, and land that as `chore: Skip template <short NEW>` without asking again.
   - **Stop following the template:** the same, with `template.follow` set to `false` instead. "Update the harness" still works, and turns the check on again.

## Look at the projects

Only in the template itself: a fix one project made in the shared files can help the others. The last look is the newest `Collect fixes from projects` entry in `src/config/app-tasks-archive.json`. Say nothing and go on when it is less than 7 days old, when the question of an earlier look is still open, or when no project this session can read has commits since then. Otherwise the look is the next lap, with these steps as its brief and plan. When the owner asks for a look, or the last entry says finds were left, read everything again, not only what changed since.

1. **Find the projects** among the repositories this session can read (the host's repository list, or `gh repo list`): they have a `.agents/skills/router/` and, after an earlier look, commits on the default branch since that day. Change nothing in them: work in a clone outside this repo.
2. **Read what each changed itself:** in the clone, fetch the template and find `OLD` (§ Steps 1–2, no branch needed), then `git diff $OLD HEAD -- <the paths of step 3>`; after an earlier look, only for the files its commits touched since.
3. **Keep** the fixes and rules any project could use. Drop what only that app needs, what the template already does in another form, and what is already a task or was declined in any entry. One exception: an open task that a project has solved is a find.
4. **Ask the owner once** (`.claude/rules/agent-behavior.md` § How to ask) about the five strongest at most, one plain sentence each, with the project it comes from: take all, only the ones they name, or none. This question is the only place that names a project.
5. **Write down the answer:** a task for each accepted find, or a line in the open task it solves; and the archive entry with the date of the look, the declined finds, and whether finds were left. It travels with the next pull request; after an answer, open one if none is under way. Nothing found: only the entry, without a question. Until it has landed, this session remembers that it has looked.

**Nothing private in this repo.** Tasks, commits and pull requests describe a find in general words, the ones the owner saw in the question: no project's name, customer, code, texts or data. The lap that builds it may read the project again, and copies nothing from it. A security hole never becomes a task or an entry: after the owner's yes it is the next lap, and is described only once the fix is live.

## Shared files

The paths in step 3 are merged. Everything else stays as the project has it: app code, README, license, changelog, vision, preferences, decisions, tasks, lap folders, Supabase and hosting settings. So does every file only the project has, such as its own skills. The two `tasks` folders are shared because they are the page for the harness's own task list. A decision that a shared file cites and the project's log lacks is in the template's log.

- A check can fail because the harness now expects something newer in an app file. Adapt the project's file with the smallest change that passes. Take the template's version (`git restore --source=$NEW --staged --worktree -- <path>`) only of files the project never changed and when no user can notice the difference. A difference they can notice is named in the question, and never goes against what the project has decided or left open.
- A document that shared files link to and the project doesn't have is taken from the template, once. Of `DOC_OWNER_PREFERENCES.md` take only the headings and explanation, with empty lists: the preferences in it are the template owner's.

## Collisions

Find out why each side changed the lines (`git log -p $OLD..$NEW -- <file>`, and the project's own log) and keep both intentions.

| Case | Result |
|---|---|
| Both changed a rule, skill or doc | Both, in the template's newer structure. If they contradict, the project's recorded decision stays and the question names it |
| `package.json` | The project's own scripts and dependencies, and the template's changes to the rest. The lockfile is never merged, only rebuilt (step 5) |
| `.claude/settings.json`, workflows | Both. A permission the project changed itself stays as it chose |
| The project removed or renamed the file | It stays that way; the pull request names it |
| The template removed a file the project changed | Removed, after moving the project's addition to where that subject now lives |
| Most collided files hold no change by the project | `OLD` is wrong: undo with `git restore --source=HEAD --staged --worktree .` and redo step 2 |
