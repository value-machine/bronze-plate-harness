// One-time script: the protected edits of lap project-post-check. Run from the repo root after the
// owner's yes, then delete it. Every replacement must match exactly once, or nothing is written.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const UPDATE = ".agents/skills/meta-intake-harness/references/template-update.md";
const INTAKE = ".agents/skills/meta-intake-harness/SKILL.md";
const SHIP = ".agents/skills/loop-ship/SKILL.md";
const ORCHESTRATE = ".agents/skills/loop-orchestrate/SKILL.md";

const edits = {
  [UPDATE]: [
    [
      `## Steps

The commands are bash.`,
      `## Check after each lap

[\`loop-ship\`](../../loop-ship/SKILL.md) step 8 runs this, so the owner never has to mention updates. Read the template's newest commit: \`git ls-remote <template repository> refs/heads/main\`. An update is due when \`template\` in the \`package.json\` that just landed names that commit neither as \`commit\` nor as \`skipped\`. Say nothing and go on when:

- this repo is the template, or \`template.follow\` is \`false\`;
- the template can't be reached;
- the owner's last answer (\`template.answered\`; without one, the date of the project's first commit, after \`git fetch --unshallow origin\` in a shallow clone) is less than 7 days old;
- the pull request of an earlier update is still open (it waits as it is; a newer template comes after its answer), or the owner closed the one for this commit.

A due update is the next lap, with the steps below as its brief and plan. The owner first gets the test of the lap that landed; the update's question comes later and on its own.

**Too far apart:** when a due update ends step 2 with an estimate, or step 4 starts with more than 20 collided files and \`OLD\` is right, undo it. On the same branch, set \`template.follow\` to \`false\` and add the backlog task \`Catch up with the template\`, land that, and tell the owner in one line. The catch-up follows the steps below when the owner picks it.

## Steps

The commands are bash.`,
    ],
    [
      "and set `template` to the repository and the full `NEW` commit.",
      "and set `template` to the repository, `commit` (the full `NEW`) and `answered` (today's date); \`skipped\` and \`follow\` go.",
    ],
    [
      `7. **Ask the owner once,** before committing (\`.claude/rules/agent-behavior.md\` § How to ask), in plain words: what they will notice, which of their own changes were combined and how, any new dependency, and then the protected files that change, a few words per group. A no means the branch is dropped. A yes covers this update only.
8. **Ship** as one pull request, on its own, through [\`loop-ship\`](../../loop-ship/SKILL.md) (a project that lacks it: its own way). Title`,
      `7. **Ship it as a draft:** one pull request, on its own, through [\`loop-ship\`](../../loop-ship/SKILL.md), which keeps a change with an open consent unmergeable (its step 5; a project that lacks it: its own way). Other work goes on while it waits. Title`,
    ],
    [
      "which was not taken. Undoing the update is reverting that pull request.",
      `which was not taken. Undoing the update is reverting that pull request.
8. **Ask the owner once** (\`.claude/rules/agent-behavior.md\` § How to ask), in plain words: what they will notice, which of their own changes were combined and how, any new dependency, and then the protected files that change, a few words per group. Nothing is merged before the answer:
   - **Take it over:** bring the branch up to date with the default branch (conflicts: § Collisions) and \`answered\` to today, and merge on green. This yes covers this update only.
   - **Skip this one:** revert the update on its branch, so that only \`template.skipped\` (the full \`NEW\`) and \`template.answered\` (today) change in \`package.json\`, and land that as \`chore: Skip template <short NEW>\` without asking again.
   - **Stop following the template:** the same, with \`template.follow\` set to \`false\` instead. "Update the harness" still works, and turns the check on again.`,
    ],
    [
      "- A check can fail because the harness now expects something newer in an app file. Where the project never changed that feature folder or page, take the template's version of it (`git restore --source=$NEW --staged --worktree -- <path>`); otherwise adapt the project's file.",
      "- A check can fail because the harness now expects something newer in an app file. Adapt the project's file with the smallest change that passes. Take the template's version (`git restore --source=$NEW --staged --worktree -- <path>`) only of files the project never changed and when no user can notice the difference. A difference they can notice is named in the question, and never goes against what the project has decided or left open.",
    ],
    [
      "- A document that shared files link to and the project doesn't have (`DOC_OWNER_PREFERENCES.md`) is taken the same way, once.",
      "- A document that shared files link to and the project doesn't have is taken from the template, once. Of `DOC_OWNER_PREFERENCES.md` take only the headings and explanation, with empty lists: the preferences in it are the template owner's.",
    ],
    ["is part of the question in step 7.", "is part of the question in step 8."],
  ],
  [INTAKE]: [
    [
      "| Called by | owner |",
      "| Called by | owner · [`loop-ship`](../loop-ship/SKILL.md) (template check after a lap) |",
    ],
  ],
  [SHIP]: [
    [
      "· when CI is green → [`loop-verdict`](../loop-verdict/SKILL.md) |",
      "· when CI is green → [`loop-verdict`](../loop-verdict/SKILL.md) · once the lap has landed → [`meta-intake-harness`](../meta-intake-harness/SKILL.md) (template check) |",
    ],
    [
      "§ Production landing.\n",
      "§ Production landing.\n\n   **Template check,** after the handoff: [`template-update.md`](../meta-intake-harness/references/template-update.md) § Check after each lap. A due update is the next lap, ahead of `loop-backlog`.\n",
    ],
  ],
  [ORCHESTRATE]: [
    [
      "step 7, without asking the owner, and archive its session.",
      "step 7, without asking the owner, and archive its session. Once per run, after the first merge, run its step 8 template check; a due update gets its own thread.",
    ],
  ],
};

const results = Object.entries(edits).map(([path, pairs]) => {
  let text = readFileSync(path, "utf8");
  for (const [from, to] of pairs) {
    const count = text.split(from).length - 1;
    if (count !== 1)
      throw new Error(`${path}: expected 1 match, found ${count}: ${from.slice(0, 80)}`);
    text = text.replace(from, () => to);
  }
  return [path, text];
});
for (const [path, text] of results) writeFileSync(path, text);
execFileSync("node", ["scripts/sync-agent-config.mjs"], { stdio: "inherit" });
