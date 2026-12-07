# Test board

How [`loop-orchestrate`](../SKILL.md) step 4, and [`loop-verdict`](../../loop-verdict/SKILL.md) while the away switch is on, keep the owner's Stop 2 work and parked questions in one private artifact instead of the chat (test-board D1–D10, afk-board D1–D3). An away stretch without an orchestrator gets its own board, run name `away-<YYYY-MM-DD>`, and follows the same steps. In a long run, test steps posted in chat get buried under thread traffic. The orchestrator then restates them, which buries the owner in text and burns tokens. On the board, each test lives in one place that stays visible, and the owner reports back there.

**Surface.** Only where the host publishes artifacts with the `artifact` capability (Claude app, claude.ai/code). Elsewhere (Cursor, a terminal without the Artifact tool) Stop 2 stays in chat in the [`loop-verdict`](../../loop-verdict/SKILL.md) format. If a run moves to such a surface, post every open card as that chat handoff once. A verdict typed in chat ("pass CSV export") is always accepted, board or not.

## What the board holds

One card per PR at Stop 2: the task title, PR link, preview link, the [`loop-verdict`](../../loop-verdict/SKILL.md) step 1 content (steps to try, each with what the owner should see; what checks couldn't cover; choices the owner would notice), a ✓ / ✗ and note per step, **Pass / Change / Drop**, and a message thread between the owner and the orchestrator. Merged and dropped laps move to a collapsed *Done* list; a lap with no owner test lands there on merge with its `Watch for:` line (`loop-verdict` step 0). With the away switch on, a question that parks a lap becomes a **question card** with its options (same labels and descriptions the question tool would show, recommended first); the owner's pick counts exactly like a chat answer (afk-board D2). A question about look or layout becomes a **visual question card**, away switch on or off (§ Visual questions). Other questions still go to chat with the question tool. When a run has nothing left to build, the board shows a **run summary** at the top (§ Orchestrator steps 5).

## Files

A multi-file artifact with one writer per file, so saves from the two sides never conflict (test-board D7):

| File | Writer | Holds |
|---|---|---|
| `index.html` | nobody after creation | the page ([`test-board-page.md`](test-board-page.md)) |
| `board.json` | the orchestrator, through the `Artifact` tool | cards, replies, which owner entries are handled |
| `owner.json` | the page, through the files form of `artifact.publish` with `ifMatch` | the owner's verdicts and messages, append-only |
| `pick.js` | nobody after creation | the pick script visual pages load ([`test-board-page.md`](test-board-page.md)) |
| `visuals/<lap>-<round>.html` | the orchestrator, once, with the card | one visual question page; never changed or removed while its lap is open |

`board.json`:

```json
{
  "run": "run-2026-11-23",
  "cards": [
    {
      "lap": "csv-export",
      "round": 2,
      "title": "Export tasks as CSV",
      "pr": "https://github.com/<owner>/<repo>/pull/42",
      "preview": "https://<preview-host>/",
      "state": "ready",
      "steps": [{ "try": "Open Tasks, tap Export", "see": "a CSV downloads with every task" }],
      "uncovered": "Large backlogs (over 1,000 tasks) not tried",
      "picked": "",
      "replies": [{ "text": "New preview with due dates.", "at": "2026-11-23T10:00:00Z" }]
    },
    {
      "lap": "invoice-pdf",
      "round": 1,
      "kind": "question",
      "title": "Invoice PDF: which library?",
      "question": "Rendering PDFs needs a new dependency. Which one?",
      "options": [{ "label": "pdf-lib (Recommended)", "description": "Small, no native build; layout by hand." }, { "label": "Wait", "description": "Park the task; nothing is installed." }],
      "state": "ready",
      "replies": []
    }
  ],
  "summary": { "at": "2026-11-23T18:00:00Z", "built": 4, "toTest": ["Export tasks as CSV"], "questions": ["Invoice PDF: which library?"], "merged": [{ "title": "Fix date sorting", "pr": "https://github.com/<owner>/<repo>/pull/43", "watch": "Tasks sort by due date, oldest first" }] },
  "handled": ["e-1732350000000-a1b2"],
  "done": [{ "title": "Avatar in top bar", "pr": "https://github.com/<owner>/<repo>/pull/41", "outcome": "merged", "watch": "" }]
}
```

`owner.json`:

```json
{
  "entries": [
    {
      "id": "e-1732350000000-a1b2",
      "lap": "csv-export",
      "round": 1,
      "kind": "verdict",
      "verdict": "change",
      "text": "Needs due dates",
      "results": [{ "result": "fail", "note": "no due date column" }],
      "at": "2026-11-23T09:40:00Z"
    }
  ]
}
```

- `state`: `ready` to test · `changing` while a Change is with its thread · `merging` after a Pass.
- `round` starts at 1 and goes up with every new preview of that PR. An entry for an older round is stale.
- Card `kind`: absent for a PR card, `question` for a parked question (`question`, `options`; no preview, PR or steps). A visual question card has `visual` and `choices` in place of `options` (§ Visual questions).
- Entry `kind`: `verdict` (`verdict`: `pass` · `change` · `drop`; `results` are the step ticks for that round), `answer` (`answer`: the picked option's label, or a one-line summary of a visual pick with its `choice`; `text`: an optional note; a question card only) or `message` (`text` only).
- The page keeps ticks and notes on the device while the owner tests and sends them only with a verdict. A tick on its own neither saves nor rings the doorbell, so it costs the orchestrator no turn (test-board D8).
- Each sent entry shows *waiting for the orchestrator* on the card until its `id` appears in `handled`.
- **Doorbell.** A save by the page does not wake the orchestrator (seen in the live smoke test), but a comment sent to Claude does. So with every verdict or message the page also sends one comment to Claude on that card (`comments.sendToClaude`). The comment carries the verdict, the round, the entry `id` and the note, so it is enough on its own if `owner.json` lags (test-board D10).

## Orchestrator steps

1. **Create** the board at the first Stop 2 of a run, unless step 6 finds one. Copy the page and `pick.js` from [`test-board-page.md`](test-board-page.md) (its two code blocks; no need to read it through) to `<scratchpad>/test-board/` and change its `<title>` to `Test board · <run>` (the tag names the artifact; the publish `title` parameter doesn't override it). Write `board.json` and `owner.json` (`{"entries": []}`) next to it, and publish once: `file_path` is the page, `files` holds both JSON files and `pick.js`, `capabilities: {artifact: {}, comments: {}}`, icon `checklist`. Load the artifact skills the host requires before that first publish; the template already meets the page contract. Then confirm the watch: `ArtifactComments` with `action: "watch"` and no `url` lists it. The watch is what turns doorbell comments into turns here.
2. **Write** only `board.json` after that, plus a new visual page in the same publish as its card: publish the page's `file_path` with `files: {"board.json": …}` (the tool needs the page file too; `owner.json`, left out, is kept). Never write `owner.json`. Read `owner.json` right before each write. Every page save is a new version, and the `Artifact` tool refuses a publish not built on it. The refusal hands you the live version and marks it read, so publish again. If it then says the content is unchanged, that is its confirmation step: publish once more and it goes through. Add a card when a PR reaches Stop 2. When a Change round brings a new preview, raise the card's `round`, replace its steps and set `state` to `ready`.
3. **Read** `owner.json` (`Artifact` read with `path: "owner.json"`) on every doorbell comment, and also on every other event (a thread report, an owner message), so a missed doorbell is still found. If a doorbell names an entry that `owner.json` doesn't hold yet, read it once more, then act on the comment's own text. Act on each entry whose `id` isn't in `handled`:
   - **Verdict for the card's current round:** act as in [`loop-orchestrate`](../SKILL.md) step 4. Pass: sweep, then merge. Change: send the ✗ steps, their notes and `text` to the thread. Drop: close. A verdict on the board counts exactly like one in chat (test-board D2). Then set `state`, add a one-line reply, and add the `id` to `handled`.
   - **Verdict for an older round:** don't act. Reply that it was for an earlier preview, and mark it handled.
   - **Answer to a question card:** on a visual card, check `choice` first (§ Visual questions); an invalid one gets a reply asking again and is marked handled, nothing else. Act as on the same answer in chat (the parked lap resumes, or its row closes), then set `state` to `merging` so the card leaves the board, move it to *Done* with outcome `answered: <label>`, and mark it handled.
   - **Message:** answer it with a reply on the card, relaying to the thread when only the thread can answer, and mark it handled.
   Write all of it back to `board.json` in one publish per event. Then reply to each doorbell thread in one line and resolve it (`ArtifactComments` `reply`, then `resolve`).
4. **Chat** carries only the board link and one line per change: `Test board: <url> · To test: <titles> · Merged: <titles>`. Never repeat steps or verdict questions in chat (test-board D3). With the away switch on, cards and question cards land on the board, and the chat line names them.
5. **Summarize** when nothing is left to build (every approved task merged, waiting on the owner, or parked): write `summary` into `board.json`: `built` (laps finished this run), `toTest` (PR cards in `ready`), `questions` (question cards), `merged` (laps merged without a test, each with its `watch` line). Chat gets one line: `Run finished · Test board: <url> · To test: <n> · Questions: <n> · Merged: <n>` (afk-board D3). Refresh the summary when a later event changes those lists.
6. **Close** the run by leaving every card under *Done*. The next run creates a new board.
7. **Resume** after an orchestrator restart (`loop-orchestrate` step 1): find the run's board with `Artifact` list (title `Test board · <run>`), read `board.json` and `owner.json`, and watch it again (`ArtifactComments` with `action: "watch"` and its `url`). Never create a second board for a run that has one. Rebuild the local page file from [`test-board-page.md`](test-board-page.md) if the scratchpad is gone; only `board.json` is published from now on.

## Visual questions

For a question whose options differ in how something looks or is laid out ([`asking.md`](../../loop-refine/references/asking.md) § Visual questions). The visual's form is free: mockups side by side, one live preview with parts to switch, anything that shows the real options. Only the return path below is fixed (visual-question D1–D4).

**Where.** No board yet: create one as in step 1, run name `ask-<YYYY-MM-DD>` (or the away or orchestrator board when one is open). Under `loop-orchestrate`, a thread sends the question, the `choices` and the visual page's HTML to the orchestrator, which publishes them. Chat carries the board link and the question in one line; an answer typed in chat still counts.

**Card** in `board.json`: `kind: "question"`, `title`, `question`, `visual: "visuals/<lap>-<round>.html"` (that path pattern only; the page refuses others) and `choices: [{ "key": "hair", "values": ["short", "long"] }, …]`, recommended value first. Side-by-side mockups are one key (`option`) with one value per mockup.

**Visual page** (`visuals/<lap>-<round>.html`): a complete document that loads `<script src="../pick.js"></script>` and calls `TBPick.button(el, () => ({ choice, answer }))` on its pick button(s): `choice` maps every declared key to one of its values, `answer` is a one-line summary. `TBPick.disarm()` after the owner changes a part. The button takes two taps; then the board validates the choice, appends `{kind: "answer", lap, round, answer, choice, text}` to `owner.json` and rings the doorbell, both through its own `sendPending` and `ring` (conflict retry included). The page never calls `claude.use` itself: it runs in an iframe on the board, which does the saving. If it doesn't load within 10 s, the card falls back to one dropdown per key.

**On the answer** (step 3): the `choice` must have exactly the declared keys, each with a declared value; otherwise reply asking again. Log it in the lap's `DECISIONS.md` as an owner answer: `choice`, the board URL and the visual's path. That visual, in the picked state, is the build target: [`ready-check.md`](../../loop-refine/references/ready-check.md) check 6 applies to it. A new round gets a new file; a picked visual is never overwritten.
