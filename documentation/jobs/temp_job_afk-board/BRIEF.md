# Brief — afk-board

**Problem:** when the owner is away (away switch), finished work and parked questions end up spread over chat; when everything is done the owner needs one place that lists what to test (Pass / Change / Drop, as elsewhere) and what to answer.

**Success check:** with the away switch on and artifacts available, every Stop 2 handoff is a test-board card (also without an orchestrator), every parked question is a question card whose pick counts as a chat answer, and when nothing is left to build the board shows a run summary (to test, questions, merged without a test with their watch line) and chat gets one line with the link.

**In scope:** `loop-orchestrate/references/test-board.md` (question cards, summary, page template), `loop-orchestrate` step 5, `loop-verdict` steps 0 and 2, `agent-behavior` rule § Away switch end-of-turn line.

**Out of scope:** new verdict options (Pass / Change / Drop stay, test-board D2); surfaces without artifacts (unchanged chat flow).

**Owner test:** none (harness change; the page was render-tested headless).

**Size:** S.
