#!/usr/bin/env node
/**
 * Protected edits of the lap project-post-collect, waiting for the owner's yes.
 * Run from the repo root: node scripts/temp_project-post-collect-protected-edits.mjs
 * Every replacement must match exactly once, otherwise nothing is written. Deleted after use.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const SKILL = ".agents/skills/meta-intake-harness/SKILL.md";
const UPDATE = ".agents/skills/meta-intake-harness/references/template-update.md";

const edits = [
  [
    UPDATE,
    "so the owner never has to mention updates. Read the template's newest commit:",
    "so the owner never has to mention updates. In the template itself (`origin` is the repository in `template.repository`), follow § Look at the projects instead. Read the template's newest commit:",
  ],
  [UPDATE, "- this repo is the template, or `template.follow` is `false`;", "- `template.follow` is `false`;"],
  [
    UPDATE,
    "or the owner closed the one for this commit.\n",
    "or the owner closed the one for this commit;\n- no shared file changed: after steps 1–2 without the new branch, `git diff --quiet <template.skipped, otherwise $OLD> $NEW -- <the paths of step 3>` finds nothing. Look at this one last. Nothing is recorded; the next lap compares again.\n",
  ],
  [
    UPDATE,
    "\n## Shared files\n",
    `
## Look at the projects

Only in the template itself: a fix one project made in the shared files can help the others. The last look is the newest \`Collect fixes from projects\` entry in \`src/config/app-tasks-archive.json\`. Say nothing and go on when it is less than 7 days old, when the question of an earlier look is still open, or when no project this session can read has commits since then. Otherwise the look is the next lap, with these steps as its brief and plan. When the owner asks for a look, or the last entry says finds were left, read everything again, not only what changed since.

1. **Find the projects** among the repositories this session can read (the host's repository list, or \`gh repo list\`): they have a \`.agents/skills/router/\` and, after an earlier look, commits on the default branch since that day. Change nothing in them: work in a clone outside this repo.
2. **Read what each changed itself:** in the clone, fetch the template and find \`OLD\` (§ Steps 1–2, no branch needed), then \`git diff $OLD HEAD -- <the paths of step 3>\`; after an earlier look, only for the files its commits touched since.
3. **Keep** the fixes and rules any project could use. Drop what only that app needs, what the template already does in another form, and what is already a task or was declined in any entry. One exception: an open task that a project has solved is a find.
4. **Ask the owner once** (\`.claude/rules/agent-behavior.md\` § How to ask) about the five strongest at most, one plain sentence each, with the project it comes from: take all, only the ones they name, or none. This question is the only place that names a project.
5. **Write down the answer:** a task for each accepted find, or a line in the open task it solves; and the archive entry with the date of the look, the declined finds, and whether finds were left. It travels with the next pull request; after an answer, open one if none is under way. Nothing found: only the entry, without a question. Until it has landed, this session remembers that it has looked.

**Nothing private in this repo.** Tasks, commits and pull requests describe a find in general words, the ones the owner saw in the question: no project's name, customer, code, texts or data. The lap that builds it may read the project again, and copies nothing from it. A security hole never becomes a task or an entry: after the owner's yes it is the next lap, and is described only once the fix is live.

## Shared files
`,
  ],
  [
    SKILL,
    "the project records the template commit it now has.\n",
    "the project records the template commit it now has. In the template itself the same file collects fixes from the projects (§ Look at the projects).\n",
  ],
  [
    SKILL,
    `the template update", "ingest this skill", drops files in the inbox, or applies an adoption
  guide from another repo. Not for in-repo drift (use meta-audit-harness) or authoring one skill
  from scratch (use meta-write-skill).`,
    `the template update", "collect fixes from the projects", "ingest this skill", drops files in
  the inbox, or applies an adoption guide from another repo. Not for in-repo drift (use
  meta-audit-harness) or authoring one skill from scratch (use meta-write-skill).`,
  ],
  [SKILL, "one yes per template update |", "one yes per template update; one answer per look at the projects |"],
];

const files = new Map();
for (const [file, from, to] of edits) {
  const text = files.get(file) ?? readFileSync(file, "utf8");
  if (text.split(from).length !== 2) {
    console.error(`No single match in ${file}: ${from.slice(0, 80)}`);
    process.exit(1);
  }
  files.set(file, text.replace(from, () => to));
}
for (const [file, text] of files) writeFileSync(file, text);
execFileSync("node", ["scripts/sync-agent-config.mjs"], { stdio: "inherit" });
console.log(`Edited ${files.size} files; mirrors synced.`);
