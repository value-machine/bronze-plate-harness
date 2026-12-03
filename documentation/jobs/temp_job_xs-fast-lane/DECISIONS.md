# Decisions — xs-fast-lane

Job: `temp_job_xs-fast-lane`
Updated: 2026-12-03

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | XS brief shape and consent | closed | At XS the brief is the restatement line plus one `brief` row in `DECISIONS.md`; no `BRIEF.md`, no claim-check subagent; `.agents/skills/**` edits approved | owner | Owner picked "XS fast lane" in the orchestrator's chat, relayed in the thread brief. Rejected: keep the full lane at every size; a shorter BRIEF.md at XS (still a file and a subagent) |
| D2 | Where the XS plan lives | closed | A `## Plan` section in the same `DECISIONS.md` | loop-refine | clear-winner: one file per XS lap, and the plan sits next to the brief row it builds. Rejected: `BRIEF.md` § Plan (recreates the file D1 removes); no written plan (loop-build and loop-check gate on plan phases) |
| D3 | When the size is called | closed | A first size call at the end of step 2 picks the lane; step 8 confirms it, and an XS lap that grows past XS writes `BRIEF.md` from the row and runs the full lane | loop-refine | clear-winner: the lane must be known before step 4 drafts. Rejected: draft a full brief first and drop it at XS (spends the effort the lane saves) |
