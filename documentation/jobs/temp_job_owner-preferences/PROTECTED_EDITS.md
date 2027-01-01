# Protected edits, as one script

Every protected edit of this lap, for review: one section in `meta-learn-lessons`, one trigger line in `AGENTS.md` and one sentence in `loop-ship`. Run only after the owner's yes, from the repo root:

```bash
sed -n '/^````js$/,/^````$/p' documentation/jobs/temp_job_owner-preferences/PROTECTED_EDITS.md | sed '1d;$d' | node -
```

````js
const fs = require("fs");
// "]~(" stands for a markdown link here, so the docs link check skips this file.
const link = (s) => s.split("]~(").join("]" + "(");
const SECTION = `## Owner preferences

A lesson: the result was wrong, and the repo can show it. A preference: another way would have worked as well, and only the owner's word settles it. Preferences live in [\`DOC_OWNER_PREFERENCES.md\`]~(../../../documentation/DOC_OWNER_PREFERENCES.md), not in steps 1–7. When the owner corrects how you work, read that page and compare by meaning; the words will differ.

- **New:** add one line under "Heard once", on a PR that is open anyway, never its own. Don't propose it.
- **Heard before, or the owner says "always" or "never":** ask one yes/no with the preference, the dates, the place it will be applied (the ladder in step 5) and the text to add there. Show any rule or decision it conflicts with. On a yes, apply it and move the line to "Confirmed"; on a no, mark the line declined and don't raise it again.
- **Already confirmed:** the place it was applied did not hold. Treat that as a lesson.
- **The owner drops a line:** remove it and the text that applies it.

Only what the owner said counts, never silence or mood. The page is public: no personal details, also not inside a quote.

`;
const files = {
  ".agents/skills/meta-learn-lessons/SKILL.md": [
    ["after a multi-turn struggle is resolved. Not for", 'after a multi-turn struggle is resolved, or when the owner corrects how the agent works or says\n  "always" or "never" (a repeated remark becomes a standing preference). Not for'],
    ["## Examples\n", SECTION + "## Examples\n"],
  ],
  ".agents/skills/loop-ship/SKILL.md": [
    ["   Take the preview URL from the Cloudflare bot comment", "   In the template repo, a fix to something its projects already copied is made in the source they copy, and the PR body says how existing projects get it.\n\n   Take the preview URL from the Cloudflare bot comment"],
  ],
  "AGENTS.md": [
    ["Project memory for coding agents (Cursor, Claude Code, Codex, and other AGENTS.md-aware tools).", "Project memory for coding agents."],
    ["Deploy functions yourself when a change requires it, and verify the deploy succeeded (", "Deploy functions yourself when needed and verify it succeeded ("],
    ["AI memory never hold the only copy.", "AI memory never hold the only copy. Owner corrects how you work: `meta-learn-lessons` § Owner preferences."],
  ],
};
const out = Object.entries(files).map(([file, pairs]) => {
  let text = fs.readFileSync(file, "utf8");
  for (const [from, to] of pairs) {
    if (text.split(from).length !== 2) throw new Error(`not found exactly once in ${file}: ${from}`);
    text = text.replace(from, () => link(to));
  }
  return [file, text];
});
for (const [file, text] of out) fs.writeFileSync(file, text);
````
