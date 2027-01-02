# Decisions — project-post-check

Job: `temp_job_project-post-check`
Updated: 2027-01-02

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Where the check runs | closed | `loop-ship` step 8, once a lap has landed and its test is handed over; under `loop-orchestrate` once per run | loop-refine; put to the owner on the same card, because the task said "when work starts" | every lap passes it, the update starts from an up-to-date default branch, and nothing has to be remembered during the lap. considered: `loop-refine` step 1 (the work the owner asked for waits for the update, or the update has to be remembered until the lap ends; parallel threads each check), `loop-backlog` (direct requests and threads skip it), a session hook (Claude only) |
| D2 | Order of requested work and update | closed | The requested work first, the update as the next lap | loop-refine | clear-winner: the owner waits for nothing and the two never run at the same time. considered: update first, both at once |
| D3 | While the yes is pending | closed | The update waits as a draft pull request; other laps go on | orchestrator (2027-01-02); put to the owner on the approval card of the protected edits | Replaces "nothing is committed or sent before the yes" from slice 1. It survives a closed session, CI has judged it before the owner does, and `loop-ship` step 5 treats any open consent this way. The same draft waits until it is answered; a newer template comes after the answer. considered: uncommitted in a separate worktree |
| D4 | How often | closed | At most one question a week per project, counted from the last answer; a new copy counts from its first commit | loop-refine | clear-winner: needs one date. "update the harness" still works at any time. considered: a number of commits (needs a fetch each time), every new commit, template releases (none since 2026-10-26) |
| D5 | Where the answer is kept | closed | `template` in `package.json`: `answered`, `skipped`, `follow` | loop-refine | clear-winner: next to `commit` (project-post-update D2), readable without Claude or GitHub. considered: the closed pull request, the decision log |
| D6 | A stranger's copy | closed | No separate question: each update question also offers "stop following the template" | loop-refine | clear-winner: one question instead of two, and nothing changes in a project before its owner's yes. considered: a question before the first update |
| D7 | A project too far apart | closed | More than 20 collided files, or a starting point that is only an estimate: undo, stop checking, one backlog task "Catch up with the template" | loop-refine | clear-winner: in the brainstorm's table the projects that need a catch-up had 41 or more, the others 13 or fewer. considered: try it anyway, ask the owner |
| D8 | Can't reach the template | closed | Say nothing; the next lap checks again | loop-refine | clear-winner. considered: one line in chat |
| D9 | A failing check on an app file | closed | The smallest change to the project's file; the template's version only where no user can notice a difference; a noticeable one is named in the question | orchestrator (2027-01-02) | Replaces "take the template's folder when the project never changed it" from slice 1, which ended anonymous sign-in in one trial. considered: a separate question per behavior change |
| D10 | The preferences page in an existing project | closed | Only headings and explanation, with empty lists | orchestrator (2027-01-02) | A project that lacks the page would otherwise get another owner's preferences marked as confirmed. A new "Use this template" copy still gets them, as owner-preferences D5 chose. considered: take it whole, skip it |

## Log

- 2027-01-02 — D1, D2, D4–D8 closed via loop-refine (clear-winner); D3 closed by the orchestrator; D1 and D3 confirmed or changed by the owner's answer on the approval card
