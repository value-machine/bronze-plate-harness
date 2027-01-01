# Brief — Approve once: one yes covers a whole job

Lap: temp_job_approve-once · Harness: v0.44.0 · State: **design only, waiting for the owner's yes on the limits (D1, D2)**

## Problem

The owner approved a rule change on the board and had to approve it again in the thread's own session (decision log § thread-consent).

## Success check

A lap that edits protected files reaches a green PR with exactly one owner approval, and a PR that touches a protected file outside its approved list fails the check.

## Owner test

none — rules, skills, a script and CI; nothing shows in the app.

## Research

### Where the harness stops for consent (commit d9dc842)

| Place                                                                                                                                     | What it asks                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `agent-behavior` rule § Protected Files                                                                                                   | Yes for "that specific change"; never assumed; a Pass or merge never counts; one exception (mechanism-rename references)   |
| `agent-behavior` rule § When to ask                                                                                                       | Stop list: conflict, true tie, dependency, patch on top, data / irreversible, cost / external, bundled outcomes            |
| `loop-build` Edges, step 1                                                                                                                | Protected files in the plan need consent                                                                                   |
| `loop-orchestrate` step 3, Questions                                                                                                      | Board card, then a second approval in the thread (thread-consent D1)                                                       |
| `loop-verdict` steps 0, 4 and `owner-board.md`                                                                                            | Consent is the Pass when there is no owner test; lesson edits after a yes on a card                                        |
| `meta-learn-lessons` (+ `lesson-procedure.md`, `refresh.md`)                                                                              | One yes per lesson; removals shown first                                                                                   |
| `meta-write-skill`, `meta-grade-rule`, `meta-audit-harness`, `meta-intake-harness`, `loop-ship`, `loop-plan/references/deepen-modules.md` | Point to § Protected Files; audit and intake say earlier consent never carries over                                        |
| `architecture` and `git-workflow` rules                                                                                                   | Rule changes: warn and confirm; docs and rules "after user confirmation"                                                   |
| `.claude/settings.json` `permissions.ask`                                                                                                 | A prompt per `Edit` of each protected path                                                                                 |
| `.claude/settings.json` hooks                                                                                                             | No consent hook. `deny-git-write-on-main.cjs` blocks commits and pushes to `main`; the others install, lint and type-check |

Gap: `.claude/settings.json`, `AGENTS.md`, `CLAUDE.md` and the guard scripts are not on the Protected Files list.

### Claude Code auto mode (official docs, read 2027-01-01)

- Why the second yes happened: a message from another session "never counts as your consent" ([cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging) § How a session treats an incoming message). An approval relayed by an agent is "untrusted input" ([agent teams](https://code.claude.com/docs/en/agent-teams)).
- What counts: the owner's own message in that session, naming the action and its specifics. An approval covers one action unless it is "granted as standing" ([permission modes](https://code.claude.com/docs/en/permission-modes) § Approvals you state in conversation).
- Writes to `.claude/**` and `.husky/**` always go to the safety check; allow rules do not pre-approve them (§ Protected paths). `.agents/**` is not on that list.
- `ask` rules prompt in every mode, and a hook's "allow" does not remove the prompt ([permissions](https://code.claude.com/docs/en/permissions)).
- The safety check sees user messages, CLAUDE.md content and tool calls. Text in the repo "might not count" as approval ([auto mode config](https://code.claude.com/docs/en/auto-mode-config)). So **an approval file can't unlock anything in auto mode**, by design.
- `autoMode.allow` is a supported standing permission. It is read from user settings, managed settings or a launch flag, never from the repo. User settings don't reach cloud sessions; server-managed organization settings can ([settings](https://code.claude.com/docs/en/settings) § Settings in cloud sessions).
- A cloud thread in a claude.ai Project, and a session with several repositories, ignores this repo's permission rules and hooks (same section).

### Other agents

- **Codex** ([approvals](https://learn.chatgpt.com/docs/agent-approvals-security)): `.git`, `.agents` and `.codex` are read-only in the default sandbox. Its optional auto-review needs "enough user authorization" for high-risk actions; what counts was not found.
- **Cursor** (its docs URLs redirect to docs.grok.com, [run modes](https://docs.grok.com/build/agents-window/agent/security/run-modes)): local auto-review covers shell, MCP and fetch calls. Cloud agents "never ask you to approve an action", so there the harness rule and the CI check are the only gate.

Conclusion: the one yes is portable as _a message the owner types to the agent that does the work_. The record and the check are portable files. Each platform's own safety check stays on top, untouched.

## Design (option 1, recommended)

1. **Ask once, in the right place.** After planning, when the files are known, the lap asks. The board gets one card: what changes in plain words, the files, what is excluded, and a link to the working session with a ready sentence to send there. There is no separate yes on the board. In a plain lap, or outside artifacts, it is asked in the same chat.
   `Yes: for the job "<title>", you may edit <files> to <purpose>, as often as needed until its PR is merged or closed. Nothing else.`
2. **Record.** `documentation/jobs/temp_job_<slug>/APPROVAL.md`, committed before the first protected edit: purpose, behavior changes, exact file paths (no wildcards), excluded, ends when, the owner's words verbatim, date, session link and message id. Entries are append-only; a wider scope is a new entry with its own yes.
3. **Check.** `scripts/validate-approval.cjs` compares the PR's diff with the record. It fails when a protected file is changed that is not listed, when there is no record, or when an entry was edited after it was added. It reads its protected list and runs its code from `main`, so a PR can't loosen its own check. Generated mirrors follow their source. Mechanism-rename references are listed in the record as that exception.
4. **Purpose.** A script proves _where_, not _why_. `loop-check`'s read-only reviewer compares the diff with the recorded purpose and behavior changes; a mismatch goes to the owner.
5. **Scope.** The yes covers fix rounds and red-CI fixes in the same files for the same purpose. It ends when the PR is merged or closed, or when the owner says stop. It never carries to another job.
6. **Refused anyway?** The owner approves in that same session. A refusal is never rerouted to another session, tool or script.

### Can an agent write its own approval?

Yes: agents commit under the owner's GitHub account and can write to the board's database, so neither a commit, a GitHub review nor a board entry proves it was the owner. No file in the repo can. The design exposes a forgery instead:

- The record must cite the owner's message. The platform marks messages from other agents (`isSynthetic: true`, `origin.kind: peer`; seen on this session's own events). Before merging, an agent that didn't write the change opens the cited message and confirms it is the owner's. No match: no merge.
- The result card says "Built under your yes of <date>: <files>", so the owner sees any yes they never gave.
- The platform's safety check doesn't read the record as permission, so a forged record unlocks nothing in auto mode.
- Where a platform has no message ids, the record says "not independently verified" and the owner confirms at the result.

### Never covered in advance

Each of these still comes to the owner, even mid-job:

- spending, paid usage, a new dependency or external service
- database schema, stored data, deletion, anything irreversible
- permissions, sign-in, secrets, security, `.claude/settings.json`
- a conflict with a recorded decision; a bigger job than agreed
- messages or publishing to others in the owner's name
- **the approval rules themselves:** `agent-behavior` § When to ask and § Protected Files, the check and its list, guard hooks, the CI step that runs it, and the merge guard. These need their own yes with the exact text shown, never bundled, never with the away switch.

### With or without the two open decisions

| Open decision                                              | Yes                                                                                                                                  | No                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Merge on green without asking                              | The approval check must be green and the cited message confirmed before such a merge; "never covered" items still wait for the owner | Nothing changes: Pass covers the result, the approval covers the edits |
| Standing exception for skills describing large app systems | One named entry in the check's list on `main`, limited to those folders; such edits need no record                                   | Those skills use a normal record                                       |

## Options

1. **One yes in the working session, with record and check** (recommended). One approval per job. Cost: the owner opens the linked session once per job with protected edits.
2. **One yes in the orchestrator's chat; the orchestrator makes the protected edits.** The owner stays in one place. Cost: the orchestrator becomes a second writer on thread branches, against "threads write", and every fix round goes through it. A board click may not be enough there either, so the owner types the sentence.
3. **Standing permission in the owner's or organization's Claude settings.** Fewest asks. Cost: covers every job instead of one, Claude-only, and personal settings don't reach cloud sessions.

## Recorded decisions this touches

- Supersedes thread-consent D1 (board yes, then a job card): only the yes in the session remains.
- Amends merge-is-pass D3: one yes per job with its changes listed, instead of one per rule change. "A Pass or merge never approves" stays.
- Amends the orchestrator contract "the owner talks only to the orchestrator" for this one message.

## In scope (stage 2, after the yes)

Protected: `.claude/rules/agent-behavior.md`; `loop-orchestrate`, `loop-build`, `loop-check`, `loop-verdict` (+ `owner-board.md`), `meta-learn-lessons` (+ `lesson-procedure.md`), `meta-write-skill` SKILL files; new `loop-refine/references/approval-record.md`; `loop-ship/references/push-safety.md`; `.github/workflows/ci.yml`.
Not protected: `scripts/validate-approval.cjs` + test, `package.json`, `documentation/DOC_DECISION_LOG.md`, generated mirrors.

## Out of scope

- Will NOT touch: `.claude/settings.json`, `autoMode`, the `ask` prompts, `src/config/app-tasks.json`, `AGENTS.md`, `CLAUDE.md`.
- Deferred, reported: adding `.claude/settings.json`, `AGENTS.md`, `CLAUDE.md` and guard scripts to the Protected Files list.

## Not verified

- No auto-mode run was tried, so it is unproven that one standing sentence clears every later edit in a session. Docs say wording decides; long sessions can lose the message when compacted. A second yes can stay necessary.
- The `Edit` prompts in `.claude/settings.json` would still appear per file. The bundled script (thread-consent D1) is judged as one action instead, which also means those prompts don't fire; the owner should know that.
- Whether a board click or a question-tool answer counts as the owner's message to the safety check.
- What a real owner message looks like in the event data: only agent messages were seen.
- Codex approval scope and cloud behavior.

## Size

M — one rule, about eight skill files, one script with tests, one CI step.
