# Decisions — standing-board

Job: `temp_job_standing-board`
Updated: 2026-12-07

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | One board | closed | One standing test board per repo, title `Test board · <repo>`, for every lap in any session; test steps never go to chat, chat gets one line per card; without artifacts the chat handoff stays | owner | Supersedes test-board D1 (orchestrator runs only) and afk-board D1 (away stretch board) |
| D2 | Concurrency | closed | The artifact's `db`: `cards/<lap>` written only by the session that acts on its verdict (the lap, or the orchestrator for its threads), `entries/<id>` written by the page, `board/summary` by the finishing run; the page is published once and never again | owner + loop-plan | Supersedes test-board D4 and D7 (files `board.json` / `owner.json`). Verified against the `db` contract 0.2.103: 256 KiB per document, 25,000 documents, live `onSnapshot`. A db write wakes nobody, so the comment doorbell stays (test-board D10); it wakes every watching session, each acts only on its own cards' laps |
| D3 | Visual questions on the db board | closed | The visual's HTML lives in its card (`visual`), shown in an `iframe srcdoc` with `sandbox="allow-scripts"`; the board injects `TBPick`, so the visual needs no file or network | loop-plan | Supersedes visual-question D1 (supporting file) and the separate `pick.js`. A sandboxed frame can't reach the board or `claude.use`, so the return path stays the board's postMessage handler |
