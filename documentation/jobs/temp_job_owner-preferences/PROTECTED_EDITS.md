# Protected edits, as one script

Every protected edit of this lap, for review. Run only after the owner's yes, from the repo root:

```bash
sed -n '/^````js$/,/^````$/p' documentation/jobs/temp_job_owner-preferences/PROTECTED_EDITS.md | sed '1d;$d' | node -
```

````js
// Protected edits of lap owner-preferences. Run from the repo root, only after the owner's yes.
const fs = require("fs");
const PROCEDURE = String.raw`# Owner preferences — from a repeated remark to a standing one

The third job of [${"`"}meta-learn-lessons${"`"}]~(../SKILL.md). The list is [${"`"}DOC_OWNER_PREFERENCES.md${"`"}]~(../../../../documentation/DOC_OWNER_PREFERENCES.md): what the owner confirmed, and what was heard once.

**Lesson or preference?** A lesson: the result was wrong, and the repo, a check or a test can show it. A preference: another way would have worked as well, and only the owner's word settles it. A remark that is both is a lesson.

## When the owner corrects how you work

Corrections arrive in chat, in a board note and in a Change verdict. A choice about one feature is a decision, not a preference. Read the whole list and compare by meaning; the second time rarely uses the same words.

| What you find | Do |
|---|---|
| Nothing like it | Add a line under "Heard once". Don't propose it. |
| It is under "Heard once", or the owner says "always" or "never" | Propose it (below). |
| It is already confirmed | It was missed: add ${"`"}missed <date>${"`"} to its line and treat the miss as a lesson ([${"`"}lesson-procedure.md${"`"}]~(lesson-procedure.md)): its home did not hold, so strengthen or move it. |
| The owner declined it before | Nothing, unless they raise it again themselves. |

**Recording costs no PR.** The line rides the PR that is open or the next one this session makes. An orchestrator puts remarks made to it on the next thread PR, like its backlog edits. A session that ends without a PR loses the line: say so, don't open one for it. "Heard once" holds at most 20 lines; the oldest goes first.

**What an agent can notice:** only remarks made in its own session and lines in this file. Silence, irritation and a remark nobody wrote down are not evidence; never infer a preference from them.

## Propose

One yes/no decision ([${"`"}agent-behavior${"`"} rule § How to ask]~(../../../../.claude/rules/agent-behavior.md)). It holds the preference in one sentence, the owner's words with each date, and the home with the text to add there, so the yes covers the protected edit too.

- **Home:** the ladder in [${"`"}lesson-procedure.md${"`"}]~(lesson-procedure.md) § 3: the cheapest place that loads when the preference matters. The list itself is not loaded in every session, so a line without a home does nothing.
- **Conflict** with a rule, a recorded decision or another preference: show both texts and offer the ways out (change the old one, limit the new one, drop it). Never pick silently.
- **Scope:** ${"`"}harness${"`"} when it would help any project made from this template, otherwise ${"`"}repo${"`"}. The template repo records only ${"`"}harness${"`"} lines.

**Yes:** edit the home, move the line to "Confirmed". **No:** move it to "Declined" with the date.

## Never write down

The repo may be public and its copies inherit the file. Keep names, contact details, health, money, schedule, location, clients, opinions about people, credentials and private links out, also inside a quote: cut the quote down to the instruction. A preference that makes no sense without such a detail is not recorded; tell the owner why.

## Remove

The owner says which line, or deletes it. Remove the text in its home in the same change; their request is the consent for that edit. A rule that other decisions rest on is shown first, with what would change.
`;

// "]~(" stands for a markdown link here, so the docs link check skips this file.
const link = (s) => s.split("]~(").join("]" + "(");
const A = ".agents/skills/";
function edit(file, pairs) {
  let t = fs.readFileSync(file, "utf8");
  for (const [a, b] of pairs.map((p) => p.map(link))) {
    if (t.split(a).length !== 2) throw new Error(`anchor not unique in ${file}: ${a.slice(0, 60)}`);
    t = t.replace(a, () => b);
  }
  return [file, t];
}
const out = [
  edit(A + "meta-learn-lessons/SKILL.md", [
    ["after a multi-turn struggle is resolved. Not for", 'after a multi-turn struggle is resolved. Also when the owner corrects how the agent works, or\n  says "always" or "never" (records a first remark, proposes a standing preference on the second).\n  Not for'],
    ["[`references/refresh.md`]~(references/refresh.md) · if the lesson is a reusable", "[`references/refresh.md`]~(references/refresh.md) · if the remark is a preference → [`references/preferences.md`]~(references/preferences.md) · if the lesson is a reusable"],
    ["1. **Run now when invoked by hand:**", "**Preference instead?** When nothing was wrong but the owner wants it done another way, follow [`references/preferences.md`]~(references/preferences.md) instead of steps 1–7: compare with the list, record a first remark, propose on the second.\n\n1. **Run now when invoked by hand:**"],
  ]),
  edit(A + "loop-ship/SKILL.md", [
    ["   Take the preview URL from the Cloudflare bot comment", "   **Template repo only:** when the change fixes something that projects made from the template already copied, fix the source they copy and state in the PR body, under `## Existing projects`, how they get it (copy which file, republish what, or an adoption guide).\n\n   Take the preview URL from the Cloudflare bot comment"],
  ]),
  edit(A + "loop-backlog/references/onboarding.md", [
    ["Optional: open `documentation/DOC_APP_VISION.md` in the editor", "- Empty \"Heard once\" and \"Declined\" in `documentation/DOC_OWNER_PREFERENCES.md` (the template owner's remarks) and tell the owner in one line that the confirmed lines are defaults they can drop.\n\nOptional: open `documentation/DOC_APP_VISION.md` in the editor"],
  ]),
  edit(A + "meta-learn-lessons/references/lesson-procedure.md", [
    ["never start a new notes store.", "never start a new notes store (the one list of owner remarks is [`preferences.md`]~(preferences.md)'s)."],
  ]),
  edit("AGENTS.md", [
    ["Project memory for coding agents (Cursor, Claude Code, Codex, and other AGENTS.md-aware tools).", "Project memory for coding agents."],
    ["Deploy functions yourself when a change requires it, and verify the deploy succeeded (", "Deploy functions yourself when a change needs it, and verify it succeeded ("],
    ["AI memory never hold the only copy.", "AI memory never hold the only copy. The owner corrects how you work, or says \"always\" / \"never\": `meta-learn-lessons` § Preference."],
  ]),
  edit("CLAUDE.md", [["Claude Code notes on top of `AGENTS.md`; do not duplicate it here.", "Notes on top of `AGENTS.md`."]]),
  [A + "meta-learn-lessons/references/preferences.md", PROCEDURE],
];
for (const [f, t] of out) fs.writeFileSync(f, link(t));
console.log(out.map((o) => o[0]).join("\n"));
````
