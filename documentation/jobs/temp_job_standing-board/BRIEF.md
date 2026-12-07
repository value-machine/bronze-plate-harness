# Brief — standing-board

**Problem:** test boards exist only per orchestrator run or away stretch, so a plain lap still posts test steps in chat, and several sessions can't share one board: the single orchestrator-written `board.json` (test-board D7) has one writer.

**Success check:** one standing board per repo (`Test board · <repo>`), found or created by any session; each card is a database record written only by the session that acts on its verdict; the owner's verdicts, answers and messages are records the page writes, with the same doorbell and two-tap confirm; visual questions and the run summary live on it; chat gets one line per card.

**In scope:** `loop-orchestrate/references/test-board.md` and `test-board-page.md`, `loop-verdict` (where the handoff goes), `loop-orchestrate` (per-run board wording), `agent-behavior` § How to ask and § Turn ending wording.

**Out of scope:** surfaces without artifacts (chat handoff as before); migrating old per-run boards (they stay as they are).

**Owner test:** the demo standing board: a PR card and a visual question card; Pass on one and a pick on the other.

**Size:** M.
