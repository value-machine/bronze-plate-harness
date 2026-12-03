---
name: loop-refine
description: >-
  Turns the top backlog task — feature, bug, or Stop 2 feedback — into an agent-facing BRIEF.md:
  problem, success check, in / out of scope, touched edges, and a size estimate (XS / S / M,
  larger work cut into laps). Drafts silently from the task, app vision, feature READMEs and
  code, asks the owner only per the agent-behavior stop list, and ends Stop 1 with a one-line
  restatement. Use when loop-backlog has picked a task, after a Change verdict, or whenever a
  request must be scoped before planning — "refine this", "scope it", "what exactly do we build".
  Not for writing the build plan (use loop-plan) or for choosing which task is next (use loop-backlog).
---

# loop-refine

Second half of **Stop 1**. When this skill is done, the brief (`BRIEF.md`, or at XS the `brief` row in `DECISIONS.md`) describes exactly what the lap builds and where it stops, every product choice is either derived or answered, and the owner has seen a single restatement line. The brief is for the agent, not the owner (skill-loop D19), so getting it right here is what keeps the rest of the loop running without stops.

## Edges

| Field | Value |
|---|---|
| In | Top task in `src/config/app-tasks.json`; `documentation/DOC_APP_VISION.md`; feature READMEs and code of the touched areas; rules; owner feedback (Change verdict) |
| Out | `documentation/jobs/temp_job_<slug>/BRIEF.md` ([`references/brief-template.md`](references/brief-template.md)), or at XS the `brief` row in `DECISIONS.md` (§ XS lane); lap `DECISIONS.md` ([`references/decisions-template.md`](references/decisions-template.md)); follow-up backlog tasks when the work is cut into laps |
| Calls | if repo context is missing → [`spec-load-context`](../spec-load-context/SKILL.md) · after reading, every request (judge its state) → [`references/intake-check.md`](references/intake-check.md) · while refine runs → [`references/progress-list.md`](references/progress-list.md) · before the hand-off → [`references/ready-check.md`](references/ready-check.md) · if the task is a bug → [`spec-debug-runtime`](../spec-debug-runtime/SKILL.md) (reproduce only) · if the request changes existing behavior → [`spec-check-layer`](../spec-check-layer/SKILL.md) (fired by `architecture` rule § Layer consistency) · if the user flow itself is in question → [`spec-simplify-flow`](../spec-simplify-flow/SKILL.md) · if the request bundles outcomes the owner could judge apart → [`references/one-piece.md`](references/one-piece.md) · if the work is cut into laps → [`references/outcome-slices.md`](references/outcome-slices.md) · if the brief makes checkable claims about the repo (S / M) → [`references/claim-check.md`](references/claim-check.md) (read-only subagent) · when done → [`loop-plan`](../loop-plan/SKILL.md) |
| Called by | [`router`](../router/SKILL.md), [`loop-backlog`](../loop-backlog/SKILL.md), [`loop-orchestrate`](../loop-orchestrate/SKILL.md) |
| Next | [`loop-plan`](../loop-plan/SKILL.md) |
| Owner stops | Stop list only ([`agent-behavior` rule § When to ask](../../../.claude/rules/agent-behavior.md)), asked per [`references/asking.md`](references/asking.md) |

## Steps

1. **Open the lap.** Derive `<slug>` (kebab-case) from the task title. Create the lap branch per [`git-workflow` rule § Mode-aware branch gate](../../../.claude/rules/git-workflow.md) (one lap = one branch, skill-loop D45), then `documentation/jobs/temp_job_<slug>/` on it. Read the task. For a Change verdict, the feedback is the task. Start the progress list in the host's task tool so the owner can see where Stop 1 stands ([`references/progress-list.md`](references/progress-list.md)).
2. **Read before asking.** Read the vision, then the `README.md` of every feature the task plausibly touches, then those features' code paths ([`references/grounding.md`](references/grounding.md)). While reading, note every [debt signal](../loop-plan/references/debt-signals.md) you meet, and pull in each open `Foundation:` task whose area is in the edges while the size stays ≤ M. Recorded decisions live in those READMEs, the vision and the rules (skill-loop D48). If the vision is still `DRAFT` and the task changes product meaning, note `vision-deferred` and keep the perimeter minimal. Then check that the request is one piece of work: if it bundles outcomes the owner could judge apart, ask which one this lap owns before drafting ([`references/one-piece.md`](references/one-piece.md)). Then judge the request's state: a decided change is refined as it stands; for a problem or an outside signal, silently answer who has it, today's workaround, the smallest version and (for an outside signal) the evidence, writing `unknown` rather than guessing ([`references/intake-check.md`](references/intake-check.md)). A brief built on an unchecked solution scopes the wrong thing. Last, make a first size call with [`complexity-rubric.md`](../loop-plan/references/complexity-rubric.md): it picks the lane. XS runs steps 4 and 7 in the § XS lane form; step 8 confirms it (xs-fast-lane D3).
3. **Bugs:** call [`spec-debug-runtime`](../spec-debug-runtime/SKILL.md) to reproduce and pin the failing behavior only. The fix depth (patch, refactor, redesign) sets the size like any other work (skill-loop D27).
4. **Draft `BRIEF.md` silently** (XS: the `brief` row instead, § XS lane): problem, success check, owner test (`app` when the owner can try the change in the preview; `none` for rules, skills, settings, tooling or docs with nothing to see in the app), in scope, out of scope (will NOT do / will NOT touch), the edges table, generality (clear winner unless a second consumer is named), and requirements when size ≥ M spans roles or journeys ([`references/requirements.md`](references/requirements.md)).
5. **Find the open questions.** For each choice in the draft, check it against the stop list. Conflicts with a recorded decision are the most important ones to catch: flag them with proposed resolutions (skill-loop D3). Log clear winners in `DECISIONS.md` after naming the alternatives.
6. **Ask, one at a time,** only what remains: what can't be derived and is on the stop list ([`agent-behavior` rule § When to ask](../../../.claude/rules/agent-behavior.md)), per [`references/asking.md`](references/asking.md). Update the brief and the ledger after each answer.
7. **Check the claims.** XS: self-check, § XS lane. S / M: send every checkable claim the brief makes about the repo (§ Edges `Loop today`, absence claims, named paths, Foundation signals) to a read-only subagent that never saw the conversation; correct refuted claims and label unverifiable ones as assumptions ([`references/claim-check.md`](references/claim-check.md)). The drafting agent's own check is anchored on its reading; a fresh one is not (compound-engineering-adoption D4–D6). Skip only when the brief makes no checkable claim.
8. **Size it.** Estimate XS / S / M from the edges touched plus the refactor a clean implementation needs (skill-loop D12, [`loop-plan/references/complexity-rubric.md`](../loop-plan/references/complexity-rubric.md)). An XS call from step 2 that no longer holds writes `BRIEF.md` from the `brief` row and runs steps 4–7 in full. Anything larger than M is cut into laps of M or smaller: this lap takes the first slice, and the rest become backlog tasks right after the current top task (skill-loop D44), written as slices of one outcome ([`references/outcome-slices.md`](references/outcome-slices.md)).
9. **Restate and hand off.** First run the ready check on the written brief and the lap's decisions: complete, consistent, focused, usable by planning, alternatives named, reference parity; fix in place what keeps settled intent, and ask a gap only when the fix would choose behavior or scope ([`references/ready-check.md`](references/ready-check.md)). Single claims were checked in step 7; this catches what only shows when the brief is read whole (refine-ready-check D2). At XS the check reads the `brief` row and the ledger: the same checks, one pass. Then post the restatement line (no wait). If the owner corrects it, update the brief, rerun the failed ready checks, and restate. Then run [`loop-plan`](../loop-plan/SKILL.md).

## XS lane

At size XS the Stop 1 paperwork costs more than the change itself (xs-fast-lane D1). The one-piece, intake and ready checks still run, because they are what stop wrong work; only the ceremony shrinks.

- **Brief (step 4):** no `BRIEF.md`. The brief is the restatement line plus one `brief` row in the lap's `DECISIONS.md` ([`references/decisions-template.md`](references/decisions-template.md) § XS brief row): in scope, top non-goal, success check, owner test, the edge. Product choices still get their own rows (step 5).
- **Claims (step 7):** no subagent. Open each path or behavior the row names and confirm it yourself; label what you couldn't confirm `Assumption — unverified:`.
- **Plan:** `loop-plan` writes the XS plan as `## Plan` in the same `DECISIONS.md` (xs-fast-lane D2).
- **Growing:** when step 8, `loop-plan` step 7 or a `loop-build` overrun puts the lap above XS, write `BRIEF.md` from the row and run the skipped steps before going on.

## Examples

**Example 1 — sharp request, no questions**
Input: top task "Show the user's avatar in the top bar". The profile feature README already defines the avatar source, and the top bar is in `layouts/`.
Output: brief with edges `profile` (ride) and `layouts` (ride), claim check `2 confirmed`, size S (two feature areas), no questions. Chat: `Building: avatar in the top bar from the existing profile image. Not: avatar upload. Size: S.`

**Example 2 — conflict with a recorded decision**
Input: "Let guests save drafts". The `drafts` README records "drafts require an account (owner, v0.40.0)".
Output: one question: keep the account requirement and prompt sign-up, store guest drafts locally, or reverse the decision and store them server-side. Each option states its consequences, and a challenge option is included. Once answered, the brief and the ledger record it, and `loop-build` later updates the `drafts` README line.

**Example 3 — XS lane**
Input: top task "Fix the typo in the sign-in button label". One component in `auth`, no product choice.
Output: no `BRIEF.md`; `DECISIONS.md` with the `brief` row (success check: the button reads "Sign in"; owner test: app; edge: `auth` ride) and the label path confirmed by opening it. Chat: `Building: fix the sign-in button label. Not: other auth copy. Size: XS.`

## Output

At XS: the `brief` row in `DECISIONS.md` (§ XS lane) and the chat line. Otherwise: `BRIEF.md` per [`references/brief-template.md`](references/brief-template.md) (including its `Claim check:` line), the lap `DECISIONS.md`, and one chat line:

```text
Building: <in scope>. Not: <top non-goal>. Size: <XS|S|M>.
```

## Not for

| Case | Use |
|---|---|
| Choosing or reordering the next task | [`loop-backlog`](../loop-backlog/SKILL.md) |
| How to build it: phases, files, tests | [`loop-plan`](../loop-plan/SKILL.md) |
| Root-causing a bug beyond reproduction | [`spec-debug-runtime`](../spec-debug-runtime/SKILL.md) |
| Questions with no repo change ("how does X work?") | Answer directly; not a lap (skill-loop D54) |
