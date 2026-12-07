# Brief — visual-question

**Problem:** questions about look or layout reach the owner as text options; the question tool's `preview` field is text only, so the owner can't see what they pick.

**Success check:** a stage can ask a look-or-layout question as a visual question card on the test board, with or without the away switch: the visual's form is free, the owner picks with two taps, the board appends `{kind: "answer", lap, round, answer, choice}` to `owner.json` and rings the doorbell, and the agent validates `choice` against the card's declared `choices` and keeps the picked visual as the build target (ready-check 6).

**In scope:** `loop-orchestrate/references/test-board.md` (§ Visual questions, files, card and entry fields, steps 1–3), `test-board-page.md` (iframe card, fallback, `pick.js`), `loop-refine/references/asking.md` (when to use it).

**Out of scope:** surfaces without artifacts (text options as before); the question tool itself.

**Owner test:** the demo board (configurator card) — pick a look, see the card switch to waiting, and the agent confirms the entry and the doorbell.

**Size:** S.
