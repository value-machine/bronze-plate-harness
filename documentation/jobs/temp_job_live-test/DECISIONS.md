# Decisions — live-test

Job: `temp_job_live-test`
Updated: 2027-01-01

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Merge and owner test order | closed | Model C, forks included: the agent merges on green CI without asking; the owner tests the live app after the merge. Models A/B keep the Pass before `develop` goes to `main` | owner (board, 2027-01-01) | Supersedes skill-loop D11 and D47 and merge-is-pass D2 for Model C. Not chosen: only for laps without data changes. Home: `git-workflow` rule § Mode behavior table |
| D2 | What still holds a merge | closed | Red CI, an open stop-list question, a protected-file consent not yet given | owner (same card) | A data migration or new package is already a stop-list question before the merge. Home: `git-workflow` rule § Guarding `main` |
| D3 | Is the live app the merged version? | closed | Before the owner is asked to try it, the agent reads the host's production build on the merge commit and then looks for the change on the live link; if the build fails, no test card is written | agent | clear-winner; considered: a fixed wait, a commit stamp in the bundle. The check run already exists, needs no app code and reads through `gh api` on any agent platform. Home: `push-safety.md` § Live check |
| D4 | Untested live changes stay visible | closed | The lap folder stays on the default branch until the lap has its verdict (a Pass is a `Verdict: pass` comment on the merged PR), and `loop-backlog` names those laps in its `To test` line; the board card, where there is one, is the view of it | agent | clear-winner; considered: a backlog task per test, a PR label. The folder exists already, holds the success check and is readable without any board |
| D5 | Verdicts after the merge | closed | Pass: nothing to land. Change: the fix is a new PR, merged on green, and the card returns as the next round. Drop: a revert PR, merged on green; an applied migration is never undone by the revert | owner (new PR or revert) + agent | Migration part: the one thing a code revert can't take back is a stop-list item |
| D6 | What the PR preview is for | closed | The agent's own check before the merge: it tries the owner's steps there. Never handed to the owner under Model C | agent | The owner no longer catches a broken screen before it is live, so the agent looks first |
| D7 | The owner merges a PR | closed | Not a verdict under Model C: the lap still gets its live check and test | agent | Follows D1: the merge comes before the test, whoever does it |
| D8 | Card field `preview` | closed | Keeps its name and holds the link to test; only the page's words change | agent | Existing cards use `preview`; renaming it would leave them without a link. The new words reach existing boards through the page version (board-links D3) |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2027-01-01 — D1, D2 closed by the owner's board answer, relayed by the orchestrator; D3–D8 closed (clear-winner)
