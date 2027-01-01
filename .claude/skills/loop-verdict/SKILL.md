---
name: loop-verdict
description: >-
  Stop 2 of the product-owner loop. Hands the owner the link to test (Model C: the live app, already
  merged; A/B: the develop preview), test steps and what the checks couldn't cover, and takes the
  verdict Pass, Change or Drop (none for a lap with no owner test; on the owner board where artifacts
  exist). Never asks to merge. Pass promotes under A/B; Change runs lessons and turns the feedback
  into the next top request; Drop reverts or closes the PR. Use when a lap is
  live or on develop, when the owner reports test results ("looks good", "ship it",
  "this is wrong", "drop it"), or asks what is waiting for them. Not for shipping steps
  (use loop-ship) or picking the next task (use loop-backlog).
---

# loop-verdict

**Stop 2.** The owner judges the real thing on the mode table's **Stop 2 surface** (`git-workflow` rule § Mode behavior table). Under Model C that is the live app, after the merge: the test holds nothing up, the loop goes on, and a verdict is welcome whenever it comes (live-test D1). Under Model A/B the verdict decides the promote. When this skill is done, the owner has the test, and a lap with a verdict is settled: passed, turned into a Change request, or dropped.

## Edges

| Field | Value |
|---|---|
| In | PR, link to test, check summary, the brief's success check (`BRIEF.md`, or the XS `brief` row in `DECISIONS.md`), PR diff of decision homes (feature READMEs, `documentation/DOC_APP_VISION.md`, `.claude/rules/**`, `.agents/skills/**`), parked questions, plan **Notes during development** |
| Out | The handoff; then promotion (A/B, via `loop-ship`), feedback tasks on the backlog, or a reverted or closed PR; lessons |
| Calls | if the verdict is Pass under A/B → [greenfield sweep](../loop-check/references/greenfield-sweep.md), then [`loop-ship`](../loop-ship/SKILL.md) (promote) · if the verdict is Change or Drop (any non-Pass counts as trouble, skill-loop D50) → [`meta-learn-lessons`](../meta-learn-lessons/SKILL.md) · where artifacts exist → [owner board](references/owner-board.md) · if the lap is a slice of an outcome (its task has `outcome`) → [`loop-refine/references/outcome-slices.md`](../loop-refine/references/outcome-slices.md) · after any verdict → [`loop-backlog`](../loop-backlog/SKILL.md) |
| Called by | [`router`](../router/SKILL.md), [`loop-ship`](../loop-ship/SKILL.md), [`loop-orchestrate`](../loop-orchestrate/SKILL.md) |
| Next | [`loop-backlog`](../loop-backlog/SKILL.md) |
| Owner stops | Stop 2 itself: Pass / Change / Drop, which under Model C nothing waits for ([`agent-behavior` rule § How to ask](../../../.claude/rules/agent-behavior.md)) |

## Steps

0. **No owner test** (`BRIEF.md` § Owner test, or the XS `brief` row's owner test, is `none`): don't ask Pass / Change / Drop. The owner's answer at Stop 1 or the protected-file consent is the Pass. Under Model C [`loop-ship`](../loop-ship/SKILL.md) step 7 has merged it; under A/B the lap is already on `develop` and reaches production with the next promote the owner asks for. The post-Pass greenfield sweep is skipped. If this was an outcome's last open slice, check its done-when ([`outcome-slices.md`](../loop-refine/references/outcome-slices.md) § Done). Then post one line: `Merged <PR> · Watch for: <how the owner would notice it's wrong the next time they use it>`, plus ` · Gap task: <title>` when that check added one. A problem found later is a Change request: a fix or revert task at the top of the backlog. Then go to [`loop-backlog`](../loop-backlog/SKILL.md) (owner-test D1). Where artifacts exist, that line goes on the owner board as a done card with its `watch` instead of chat (afk-board D3, standing-board D1).
1. **Collect only what the owner needs to test and decide:** the **Stop 2 surface** link (Model C: the live link, after its live check; never the PR preview); two or three things to try from the success check, each with what they should see; what the checks couldn't cover; any choice they would notice in the app that they didn't ask for. Decisions stay in the PR body.
2. **Post the handoff** (§ Output). On a surface with artifacts, the handoff is a card on the repo's [owner board](references/owner-board.md), chat gets only the Open line, and the verdict comes back from the board (test-board D2, standing-board D1). Read the lap's entries before you write or rewrite its card ([`owner-board.md`](references/owner-board.md) § Steps 4). A verdict from the board or in chat ends, in steps 3–5, with the lap's card finished (§ Steps 5). Without artifacts: under Model C post the handoff, ask nothing and go on with [`loop-backlog`](../loop-backlog/SKILL.md), which keeps listing the lap until its verdict (its step 3, live-test D4); under A/B ask one question with the question tool (`agent-behavior` rule § How to ask): **Pass / Change / Drop**, with a challenge option when one is grounded.
3. **Pass.** The PR already carries the archived task (`loop-ship` step 3), so a Pass needs no bookkeeping commit (merge-is-pass D1).
   1. **Model C:** it is already live, so there is nothing to land. Debugging logs kept for the owner's test become a backlog task to remove them. A merge by the owner is not a verdict: the lap still gets its live check and its test (live-test D7).
   2. **Model A/B:** run the post-Pass [greenfield sweep](../loop-check/references/greenfield-sweep.md) first (greenfield-cleanup D1). Commit what it finds (A: a follow-up PR to `develop`; B: a push to `develop`) and wait for green CI; then run [`loop-ship`](../loop-ship/SKILL.md) step 8 (promote). The owner doesn't re-test: the sweep doesn't change behavior.
   3. Non-blocking remarks become new backlog tasks after the current top one (skill-loop D17). If this was an outcome's last open slice, check its done-when ([`outcome-slices.md`](../loop-refine/references/outcome-slices.md) § Done). The lap folder is left for the next [`loop-backlog`](../loop-backlog/SKILL.md) catch-up, which removes it now the verdict is in (onboarding-first-lap D4).
4. **Change:**
   1. Run [`meta-learn-lessons`](../meta-learn-lessons/SKILL.md): a non-Pass verdict is the trouble signal (skill-loop D50). Feed it the verdict plus any red CI, size overrun, or mistake signals in **Notes during development**, and commit each rule or skill edit to the fix's PR only after the owner's yes on a consent decision card, or in chat without artifacts (merge-is-pass D3).
   2. Write the feedback as the top backlog task, linked to this lap. The lap has landed, so the fix is a new branch and PR that lands like any other (live-test D5); only a PR that is still open takes the fix itself.
   3. A slice of an outcome: re-check the remaining slices ([`outcome-slices.md`](../loop-refine/references/outcome-slices.md) § After a verdict).
   4. Hand to [`loop-backlog`](../loop-backlog/SKILL.md), which starts it at once (owner-named task, skill-loop D26) → `loop-refine` sizes the fix depth (skill-loop D50).
5. **Drop:**
   1. **Landed:** take it out with a revert PR: `git revert` the merge commit on a new branch, title `revert: <the PR's title>`, landed and live-checked like any lap without asking again (B: push the revert to `develop`) (live-test D5). An applied migration stays, file included: undoing one is a new migration and a stop-list item. When later work builds on the change, remove it as a lap instead ([`remove-feature.md`](../loop-plan/references/remove-feature.md)). **Not landed:** close the PR (skill-loop D48).
   2. The task is open again (the revert undid its archive, or it never landed). Archive it with `status: "done"` and a `dropped: <one-line reason>` note in the description: in the revert PR, together with the lap's `DOC_DECISION_LOG.md` section kept and marked dropped; for a closed PR, on the next lap's branch.
   3. A slice of an outcome: re-check the remaining slices and write the kept ones with that archive change ([`outcome-slices.md`](../loop-refine/references/outcome-slices.md) § After a verdict).
   4. Run [`meta-learn-lessons`](../meta-learn-lessons/SKILL.md) (a Drop is a non-Pass verdict). Its edits become one backlog task ("lessons from <lap>"), placed after the current top. Then go to [`loop-backlog`](../loop-backlog/SKILL.md).

## Examples

**Example 1 — Pass**
Input: owner: "works on my phone, ship it".
Output (Model C): #42 was merged on green and live before the owner got the link, so nothing is left to land; `Passed #42 · Next: loop-backlog` → Stop 1 opens with the reordered backlog.

**Example 2 — Change**
Input: owner: "CSV should include due dates, and the button is hard to find".
Output: `meta-learn-lessons` runs on the verdict (every Change does, skill-loop D50) and finds nothing to persist. One top task "CSV export: add due dates, move the button to the toolbar", linked to the lap → loop-backlog → loop-refine sizes it XS → a new PR, merged on green, and the test comes back with the live link.

## Output

The handoff, at most six short lines; everything else stays in the PR body:

```markdown
**Ready to test:** <Stop 2 surface link>
Try: 1. <action> → <what you should see> 2. …
Checks couldn't cover: <one line> | —
I picked: <a choice you'd notice in the app that you didn't ask for> | —
```

Where artifacts exist these lines are the card's fields, not chat. Without artifacts, under A/B the Pass / Change / Drop question tool call follows as the last element (`agent-behavior` rule § Turn ending); no text ask repeats it.

## Not for

| Case | Use |
|---|---|
| Committing, pushing, fixing CI | [`loop-ship`](../loop-ship/SKILL.md) |
| Choosing or ordering the next task | [`loop-backlog`](../loop-backlog/SKILL.md) |
| Rolling back a change that already passed | A Change request: a revert PR at the top of the backlog (skill-loop D52) |
