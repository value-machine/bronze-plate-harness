# Protected edits, as one patch

Not applied. Apply only after the owner's approval, from the repo root. Links are written `]~(` here so the link check skips them; the command restores them.

```bash
sed -n '/^````diff$/,/^````$/p' documentation/jobs/temp_job_system-skills/PROTECTED_EDITS.md | sed '1d;$d;s/\]~(/](/g' | git apply --whitespace=nowarn && node scripts/sync-agent-config.mjs
```

````diff
diff --git a/.agents/skills/loop-check/SKILL.md b/.agents/skills/loop-check/SKILL.md
index 7be235f..08bf5f1 100644
--- a/.agents/skills/loop-check/SKILL.md
+++ b/.agents/skills/loop-check/SKILL.md
@@ -21,7 +21,7 @@ When this skill is done, the change has passed every check the repo can run, and
 |---|---|
 | In | Lap branch diff against its base, plan + Review contract + Amendments, lap `DECISIONS.md`, rules |
 | Out | `impl`: fixes (via `loop-build`) and the check summary for Stop 2 (§ Output); `gate`: applied XS fixes, backlog tasks, questions and the gate summary (step 5, § Output) |
-| Calls | always → [`references/rule-audit.md`]~(references/rule-audit.md) (mode `impl`, or `gate` when there's no plan) · always → [`references/greenfield-sweep.md`]~(references/greenfield-sweep.md) · if UI components were added or changed → [`references/component-lens.md`]~(references/component-lens.md) · if a heavy operation is involved (`architecture` rule § Performance cost risk) → [`spec-optimize-performance`]~(../spec-optimize-performance/SKILL.md) · `impl` with blocking findings → [`loop-build`]~(../loop-build/SKILL.md) · `impl` clean → [`loop-ship`]~(../loop-ship/SKILL.md) · `gate` → none (ends at the gate summary) |
+| Calls | always → [`references/rule-audit.md`]~(references/rule-audit.md) (mode `impl`, or `gate` when there's no plan) · always → [`references/greenfield-sweep.md`]~(references/greenfield-sweep.md) · `impl`, always → [`references/system-skill.md`]~(references/system-skill.md) · if UI components were added or changed → [`references/component-lens.md`]~(references/component-lens.md) · if a heavy operation is involved (`architecture` rule § Performance cost risk) → [`spec-optimize-performance`]~(../spec-optimize-performance/SKILL.md) · `impl` with blocking findings → [`loop-build`]~(../loop-build/SKILL.md) · `impl` clean → [`loop-ship`]~(../loop-ship/SKILL.md) · `gate` → none (ends at the gate summary) |
 | Called by | [`router`]~(../router/SKILL.md), [`loop-build`]~(../loop-build/SKILL.md) |
 | Next | [`loop-ship`]~(../loop-ship/SKILL.md) (`impl`); none (`gate`) |
 | Owner stops | None, unless resolving a finding hits the stop list ([`agent-behavior` rule § When to ask]~(../../../.claude/rules/agent-behavior.md)) |
@@ -43,9 +43,10 @@ When this skill is done, the change has passed every check the repo can run, and
    - every other fixable finding becomes one backlog task in `src/config/app-tasks.json` (in a `loop-orchestrate` thread, report the rows to the orchestrator instead);
    - a finding that hits the stop list is asked as a decision, one at a time (`agent-behavior` rule § How to ask).
 
-   Gate mode then skips steps 6–7: it ends with the gate summary (§ Output), and the applied fixes stay uncommitted for the owner to keep or ship.
-6. **Hand-off:** no leftover debug code; debugging logs stay until the owner confirms they can go (`debugging` rule).
-7. **Write the check summary** and run [`loop-ship`]~(../loop-ship/SKILL.md).
+   Gate mode then skips steps 6–8: it ends with the gate summary (§ Output), and the applied fixes stay uncommitted for the owner to keep or ship.
+6. **System skills:** for each system the diff touches, write, update or confirm its skill ([`references/system-skill.md`]~(references/system-skill.md)), then run `pnpm validate:skills`.
+7. **Hand-off:** no leftover debug code; debugging logs stay until the owner confirms they can go (`debugging` rule).
+8. **Write the check summary** and run [`loop-ship`]~(../loop-ship/SKILL.md).
 
 ## Examples
 
@@ -67,8 +68,11 @@ The check summary (it goes to Stop 2):
 
 ```text
 Check (<mode>, <size>): <n> blockers fixed · <n> warnings fixed · drift / advisory <n> (listed) · not audited <rules | none> · verified: <checks> · not verified: <what the owner should test>
+System skill: <name> <written | updated: what changed | still holds>
 ```
 
+The second line is there only when the lap touched such a system; the handoff to the owner repeats it.
+
 In gate mode, list each applied fix and each new task in one line, then:
 
 ```text
diff --git a/.agents/skills/loop-check/references/system-skill.md b/.agents/skills/loop-check/references/system-skill.md
new file mode 100644
index 0000000..585b0e1
--- /dev/null
+++ b/.agents/skills/loop-check/references/system-skill.md
@@ -0,0 +1,66 @@
+# System skills
+
+A large system of the app gets its own skill, `.agents/skills/system-<name>/`, so an agent can find its way in it without reading every file first. Run by [`loop-check`]~(../SKILL.md) at the end of every lap, before the PR, and read by [`loop-plan`]~(../../loop-plan/SKILL.md) before a change is planned. The owner isn't asked ([`agent-behavior` rule § Protected Files]~(../../../../.claude/rules/agent-behavior.md)).
+
+## At the end of a lap
+
+For each system the diff touches, list its folders yourself: one system often spans several features, and its server functions and migrations belong to it. Run `node scripts/validate-skills.cjs --system <path…>` on them.
+
+| It says | Do |
+|---|---|
+| `Covered` | Compare the skill with the diff. Update it in this PR, or state in the check summary that it still holds |
+| `Needs a system skill` | Write it in this PR |
+| `No system skill needed` | Nothing, unless you had to read many files to understand the system: then write it anyway |
+
+The numbers behind it (25 files, 2,500 lines, app plus server plus database) are starting estimates. A project that already has large systems needs no separate round: each one gets its skill in the first lap that touches it.
+
+## What goes where
+
+| Fact | Home |
+|---|---|
+| One feature: purpose, structure, dependencies, the owner's decisions | The feature's `README.md`, kept short, with a link to the system skill |
+| How the parts of one system work together, across features, server and database | The system skill |
+| What holds for the whole app: layers, providers, server state | `ARCHITECTURE.md` |
+
+Move a fact that is in the wrong place; don't copy it. Leave out what one look at the code shows.
+
+## Template
+
+`pnpm validate:skills` checks this shape: exactly these sections, a description of at most 250 characters (every session loads it), only `SKILL.md` and `references/*.md`, and no path that doesn't exist. Write repo paths from the root, in backticks. The skill describes the app: it holds no instructions about how agents work, and the rules win where they differ. It has no row in the catalog.
+
+```markdown
+---
+name: system-<name>
+description: How <system> works, across <parts>. Use when planning or changing <the words people use for it>.
+---
+
+# system-<name>
+
+<What the system does for the user, in two sentences.>
+
+## Covers
+
+- `src/features/<feature>/`
+- `supabase/functions/<function>/`
+- `supabase/migrations/*_<topic>.sql`
+
+## Map
+
+<Each part: what it is responsible for, and the file to open first.>
+
+## How it works
+
+<The main flows from trigger to result, naming where one part hands over to the next.>
+
+## Never break
+
+<What must stay true, and what goes wrong otherwise.>
+
+## Common changes
+
+<For each common change: the places to edit, in order, and how to check it.>
+
+## Traps
+
+<What misled someone before.>
+```
diff --git a/.agents/skills/loop-plan/SKILL.md b/.agents/skills/loop-plan/SKILL.md
index 0022ef4..58fa277 100644
--- a/.agents/skills/loop-plan/SKILL.md
+++ b/.agents/skills/loop-plan/SKILL.md
@@ -27,7 +27,7 @@ First autonomous stage. When this skill is done, a failing test encodes the brie
 
 ## Steps
 
-1. **Load the lap.** Read `BRIEF.md` and `DECISIONS.md` (XS: no `BRIEF.md`; the brief is the `brief` row, [`loop-refine/references/decisions-template.md`]~(../loop-refine/references/decisions-template.md) § XS brief row). The brief's size sets the depth: XS → short plan in `DECISIONS.md` § Plan; S → short plan in `BRIEF.md`; M → full plan + review ([`references/complexity-rubric.md`]~(references/complexity-rubric.md)).
+1. **Load the lap.** Run `node scripts/validate-skills.cjs --system <path…>` on the folders in the brief's edges and read each skill it names before planning. Read `BRIEF.md` and `DECISIONS.md` (XS: no `BRIEF.md`; the brief is the `brief` row, [`loop-refine/references/decisions-template.md`]~(../loop-refine/references/decisions-template.md) § XS brief row). The brief's size sets the depth: XS → short plan in `DECISIONS.md` § Plan; S → short plan in `BRIEF.md`; M → full plan + review ([`references/complexity-rubric.md`]~(references/complexity-rubric.md)).
 2. **Investigate** what exists before designing. Start from the brief's research note; how much further to look is [`spec-research-problem`]~(../spec-research-problem/SKILL.md)'s call (a signal climbs, nothing else does), and the items below are what the plan needs from that looking:
    - Reuse: existing features, `src/shared/`, `src/components/common/`.
    - Feature decomposition: list the domain concepts; more than one, or over the `featureBudgets.config.cjs` budgets → split features in the plan (`app-code` rule § Feature granularity).
diff --git a/.claude/rules/agent-behavior.md b/.claude/rules/agent-behavior.md
index 4a71dff..0fe69dc 100644
--- a/.claude/rules/agent-behavior.md
+++ b/.claude/rules/agent-behavior.md
@@ -48,36 +48,22 @@ Say what was verified (commands run, behavior observed) and what was not; never
 
 ## Protected Files
 
-**CRITICAL: STOP and ASK the owner before modifying any of these files:**
+**CRITICAL: STOP and ASK the owner before modifying these files:**
 
-**Configuration Files:**
-- `.gitignore`, `.gitattributes`
-- `projectStructure.config.cjs`
-- `eslint.config.js`, `eslint.ignores.js`
-- `.dependency-cruiser.cjs`, `.dependency-cruiser-baseline.json`
-- `.prettierrc.json`, `.prettierrc.js`
-- `.editorconfig`
-- `tsconfig*.json`
+- `.gitignore`, `.gitattributes`, `projectStructure.config.cjs`, `eslint.{config,ignores}.js`, `.dependency-cruiser.cjs`, `.dependency-cruiser-baseline.json`, `.prettierrc.{json,js}`, `.editorconfig`, `tsconfig*.json`
+- `.claude/rules/**`, `.agents/skills/**`, `.husky/**`, `.github/workflows/**`
 
-**Cursor Rules and Skills:**
-- `.claude/rules/**`
-- `.agents/skills/**`
+### Exception: system skills
 
-**Git Hooks:**
-- `.husky/**`
-
-**CI/CD:**
-- `.github/workflows/**`
+Agents create and update `.agents/skills/system-*/` without asking and tell the owner in one line of the result. These only describe a large app system and must pass `pnpm validate:skills`. All other skills and rules stay protected.
 
 ### Exception: mechanism-rename references
 
-When `.claude/rules/code-style.md` § Naming requires a rename or extraction, updating references to the old name in `.claude/rules/**`, `.agents/skills/**`, and `AGENTS.md` in that same change does not need a separate approval. Any other edit to those files still stops for approval. This exception does not allow weakening an unrelated rule.
-
-**Required Behavior:**
-
-1. **When a violation or issue would need a protected file changed:** stop, and ask (§ How to ask): "This requires modifying [file]", with the options. Wait for the owner's explicit approval of that specific change, then make the change yourself.
+When `.claude/rules/code-style.md` § Naming requires a rename or extraction, updating references to the old name in `.claude/rules/**`, `.agents/skills/**`, and `AGENTS.md` in that same change needs no separate approval. Any other edit to those files still stops for approval, and no unrelated rule may be weakened.
 
-2. **Consent is one yes/no decision:** a rule or skill change a lap wants to carry (for example lessons from `meta-learn-lessons`) is asked with a one-line why, before it is committed (§ How to ask). A Pass or a merge never approves a protected-file change; a declined change becomes a backlog task (merge-is-pass D3).
+**Required:**
 
-3. **Never assume consent**, for any protected file: not when the fix seems obvious, and not inside the autonomous loop stages.
+1. **When a violation or issue needs a protected file changed:** stop and ask (§ How to ask): "This requires modifying [file]", with the options. Wait for the owner's explicit approval of that specific change, then make it yourself.
+2. **Consent is one yes/no decision:** a rule or skill change a lap wants to carry (such as a lesson) is asked with a one-line why, before it is committed. A Pass or merge never approves a protected-file change; a declined change becomes a backlog task (merge-is-pass D3).
+3. **Never assume consent**: not when the fix seems obvious, not inside the autonomous loop stages.
 
````
