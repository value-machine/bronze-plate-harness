// One-time script: the protected edits of lap project-post-update. Run from the repo root after the
// owner's yes, then delete it. Every replacement must match exactly once, or nothing is written.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const SKILL = ".agents/skills/meta-intake-harness/SKILL.md";
const REFERENCE = ".agents/skills/meta-intake-harness/references/template-update.md";

const edits = [
  [
    `  Takes external harness content dropped in .agents/harness-inbox/ — skills, rules, docs, and
  fork adoption notes with rename maps — into this repo: secret scan, inventory, classification,
  read-only analysis per item, one batched disposition report with provenance and license, and
  apply only after the owner confirms; prefers merging into existing files over new ones. Use
  when the owner drops files in the inbox, says "update the harness", "ingest this skill",
  "port this from MILA", or applies an adoption guide from another repo. Not for in-repo drift
  (use meta-audit-harness) or authoring one skill from scratch (use meta-write-skill).`,
    `  Brings harness content from outside into this repo, only after the owner confirms. Two
  sources: a newer version of the template this project was made from (a 3-way merge of the
  shared files that keeps the project's own changes), and files dropped in
  .agents/harness-inbox/ — skills, rules, docs, adoption notes (secret scan, analysis per item,
  one report with origin and license). Use when the owner says "update the harness", "take over
  the template update", "ingest this skill", drops files in the inbox, or applies an adoption
  guide from another repo. Not for in-repo drift (use meta-audit-harness) or authoring one skill
  from scratch (use meta-write-skill).`,
  ],
  [
    "When this skill is done, every inbox item has a disposition",
    "**Template update:** follow [`references/template-update.md`](references/template-update.md) instead of the steps below. When it is done, the shared files match the newest template except for the project's own changes, and the project records the template commit it now has.\n\n**Inbox:** when this skill is done, every inbox item has a disposition",
  ],
  [
    "| In | `.agents/harness-inbox/` (with origin notes), the harness corpus, the catalog |",
    "| In | `.agents/harness-inbox/` (with origin notes), or the template repo named in `package.json` § `template`; the harness corpus, the catalog |",
  ],
  [
    "confirmed edits; a cleared inbox |",
    "confirmed edits; a cleared inbox · template update: one pull request and the new `template.commit` in `package.json` |",
  ],
  [
    "| Calls | always → [`references/intake.md`](references/intake.md) · classify",
    "| Calls | template update → [`references/template-update.md`](references/template-update.md) · inbox → [`references/intake.md`](references/intake.md) · classify",
  ],
  [
    "a secret found in the inbox |",
    "a secret found in the inbox; one yes per template update |",
  ],
  [
    "## Steps\n\n1. **Pre-flight:**",
    "## Steps\n\nFor the inbox. A template update has its own steps in [`references/template-update.md`](references/template-update.md).\n\n1. **Pre-flight:**",
  ],
  [
    "inbox cleared.\n\n## Output",
    `inbox cleared.

**Example 3 — template update**
Input: "update the harness" in a project made from the template, which changed two rules itself.
Output: recorded commit found, shared files merged, both rules keep the project's lines, checks green, one yes from the owner, one pull request.

## Output`,
  ],
  [
    "· applied <yes/pending> · audit <ran>\n",
    "· applied <yes/pending> · audit <ran>\nTemplate update: <old commit> → <new commit> · combined <n files> · checks <green> · <PR link>\n",
  ],
];

const reference = `# Template update

Read by [\`meta-intake-harness\`](../SKILL.md). Takes over what the template improved since this project was made or last updated, and keeps the project's own changes. Needs git and nothing else, so any agent can run it.

The template is \`template.repository\` in \`package.json\`, or \`https://github.com/value-machine/bronze-plate-harness\` when that is missing. Updates follow its \`main\`, not its releases.

**Follow the template's copy of this file, not the project's** (after step 1: \`git show $NEW:.agents/skills/meta-intake-harness/references/template-update.md\`). It is newer, and a project that has no copy yet takes the same route.

## Steps

The commands are bash. If your shell forgets variables between calls, write the two hashes out.

1. **Fetch.** On a new branch from the up-to-date default branch, with a clean tree:

   \`\`\`bash
   git rev-parse --is-shallow-repository   # true: git fetch --unshallow origin
   git fetch --no-tags <template repository> main && NEW=$(git rev-parse FETCH_HEAD)
   \`\`\`

2. **Find the template commit this project has** (\`OLD\`). The first line that gives one:
   - \`template.commit\` in \`package.json\`;
   - the newest earlier update made by hand: a commit title or note that names a template commit (\`git log --oneline -i --grep plate-harness\`);
   - the project's first commit, whose files are an exact copy of one template commit:

     \`\`\`bash
     TREE=$(git rev-parse "$(git rev-list --max-parents=0 HEAD | tail -1)^{tree}")
     git log --format='%T %H' $NEW | grep "^$TREE"
     \`\`\`

   - a copy made with Fork: \`git merge-base HEAD $NEW\`. The rest of the route is the same;
   - none of these: the template commit whose \`.agents\`, \`.claude\` and \`scripts\` differ least from the project's (\`git diff --shortstat <commit> HEAD -- .agents .claude scripts\`). Say in the question and the pull request that it is an estimate.

   \`OLD\` equals \`NEW\`: nothing to do, stop here.

3. **Merge the shared files.** This makes one temporary commit that holds only the template's changes to shared files, and applies it:

   \`\`\`bash
   export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/template-index"
   git read-tree $OLD
   git restore --source=$NEW --staged -- .agents .claude/rules .claude/settings.json .claude-plugin .github .husky plugins scripts tests \\
     AGENTS.md CLAUDE.md ARCHITECTURE.md 'documentation/DOC_*.md' documentation/PROJECT-STRUCTURE-VALIDATION.md \\
     documentation/jobs/harness/entry-points.yaml src/features/tasks src/pages/tasks package.json agent-sync.config.json \\
     skills-lock.json release-please-config.json .dependency-cruiser.cjs .dependency-cruiser-baseline.json \\
     .editorconfig .gitattributes .gitignore .node-version .prettierrc.json eslint.config.js eslint.ignores.js \\
     featureBudgets.config.cjs projectStructure.config.cjs 'tsconfig*.json' 'vite*.ts' \\
     ':!documentation/DOC_APP_VISION.md' ':!documentation/DOC_OWNER_PREFERENCES.md' ':!documentation/DOC_DECISION_LOG.md'
   UPDATE=$(git commit-tree $(git write-tree) -p $OLD -m "template update")
   unset GIT_INDEX_FILE
   git cherry-pick --no-commit $UPDATE   # "could not apply" only means there are collisions
   \`\`\`

4. **Combine the collisions** (\`git diff --name-only --diff-filter=U\`) per § Collisions.
5. **Finish the files.** In \`package.json\`, put back the project's name, version and license, and set \`template\` to the repository and the full \`NEW\` commit. Run \`pnpm install\`, which rebuilds the lockfile from the merged \`package.json\`, then \`node scripts/sync-agent-config.mjs\` for the generated \`.claude/skills\` and \`.cursor/rules\`. Stage everything.
6. **Check** that the project's own lines survived: read \`git diff $OLD HEAD -- <file>\` for each shared file the project had changed, and find each change back in the result, without template text that now says the opposite. Then run every check in the merged \`ci.yml\`, plus \`pnpm validate:docs\` and the full \`pnpm test:run\`. A failure is fixed in this update, never by loosening a check. Over the size limit for always-on rules: shorten or path-scope the project's own lines; if that would lose meaning, raising the project's limit is part of the question in step 7. After the last fix, sync the mirrors and stage again.
7. **Ask the owner once,** before committing (\`.claude/rules/agent-behavior.md\` § How to ask), in plain words: what they will notice, which of their own changes were combined and how, any new dependency, and then the protected files that change, a few words per group. A no means the branch is dropped. A yes covers this update only.
8. **Ship** as one pull request, on its own, through [\`loop-ship\`](../../loop-ship/SKILL.md) (a project that lacks it: its own way). Title \`chore: Update the harness to template <short NEW>\`. The body lists the combined files, the files the project had removed, and what the template changed outside § Shared files (\`git diff --stat $OLD $NEW\`), which was not taken. Undoing the update is reverting that pull request.

## Shared files

The paths in step 3 are merged. Everything else stays as the project has it: app code, README, license, changelog, vision, preferences, decisions, tasks, lap folders, Supabase and hosting settings. So does every file only the project has, such as its own skills. The two \`tasks\` folders are shared because they are the page for the harness's own task list. A decision that a shared file cites and the project's log lacks is in the template's log.

- A check can fail because the harness now expects something newer in an app file. Where the project never changed that feature folder or page, take the template's version of it (\`git restore --source=$NEW --staged --worktree -- <path>\`); otherwise adapt the project's file.
- A document that shared files link to and the project doesn't have (\`DOC_OWNER_PREFERENCES.md\`) is taken the same way, once.

## Collisions

Find out why each side changed the lines (\`git log -p $OLD..$NEW -- <file>\`, and the project's own log) and keep both intentions.

| Case | Result |
|---|---|
| Both changed a rule, skill or doc | Both, in the template's newer structure. If they contradict, the project's recorded decision stays and the question names it |
| \`package.json\` | The project's own scripts and dependencies, and the template's changes to the rest. The lockfile is never merged, only rebuilt (step 5) |
| \`.claude/settings.json\`, workflows | Both. A permission the project changed itself stays as it chose |
| The project removed or renamed the file | It stays that way; the pull request names it |
| The template removed a file the project changed | Removed, after moving the project's addition to where that subject now lives |
| Most collided files hold no change by the project | \`OLD\` is wrong: undo with \`git restore --source=HEAD --staged --worktree .\` and redo step 2 |
`;

let skill = readFileSync(SKILL, "utf8");
for (const [from, to] of edits) {
  if (skill.split(from).length !== 2) throw new Error(`No single match in ${SKILL}: ${from.slice(0, 80)}`);
  skill = skill.replace(from, () => to);
}
writeFileSync(SKILL, skill);
writeFileSync(REFERENCE, reference);
execFileSync(process.execPath, ["scripts/sync-agent-config.mjs"], { stdio: "inherit" });
