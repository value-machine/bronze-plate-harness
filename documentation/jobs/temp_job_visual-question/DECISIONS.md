# Decisions — visual-question

Job: `temp_job_visual-question`
Updated: 2026-12-07

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Where the visual lives | closed | A supporting page `visuals/<lap>-<round>.html` in the board artifact, shown in an iframe on the card; the board only accepts that path pattern | loop-plan | Board data stays text; the free-form visual can't break the board's markup. Rejected: visual HTML inside `board.json` (markup from data), a separate artifact per question (a second watch and a second doorbell path) |
| D2 | Who saves the pick | closed | The board page: the visual posts `{tb:1, type:"pick", choice, answer}` to its parent, and the board reuses its own `sendPending` (ifMatch, conflict retry) and `ring` | loop-plan | The board's save and doorbell are proven in the live smoke test (test-board D10); whether a supporting page gets `window.claude` in the viewer is unverified, so the visual never depends on it. Rejected: each visual calling `claude.use("artifact")` itself |
| D3 | The fixed contract | closed | `pick.js` (one copy at the artifact root): `TBPick.button(el, get)` with two taps, `TBPick.disarm()`, auto-size and a ready signal; card declares `choices: [{key, values}]`, recommended value first; side-by-side mockups use one key | owner brief | Free visual form, tight return path (owner). 10 s without the ready signal → one dropdown per key, so a blocked iframe still gets an answer |
| D4 | When to use it | closed | Options differing in look or layout, or the vision says the owner prefers visuals; away switch on or off; text options where artifacts aren't available | owner brief | `asking.md` § Visual questions |
