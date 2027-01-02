# Decisions — Project post 3/3: the template collects fixes from projects

Job: `temp_job_project-post-collect`
Updated: 2027-01-02

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Where it runs | closed | In the check after each lap (project-post-check D1); in the template that check becomes the look at the projects | loop-refine | clear-winner: both callers stay as they are, and it runs after the requested work. considered: `loop-backlog`, when work starts, a schedule |
| D2 | How often | closed | At most once a week, and only when a readable project has commits since the last look | loop-refine | clear-winner: same rhythm as the way down. considered: every lap, a number of commits |
| D3 | Finding the projects | closed | Among the repositories the session can read, by their files; what it can't read is skipped without a word | loop-refine | clear-winner: no list in a public repo, any agent. Accepted limit: one date for all projects, so a change in a project that a look couldn't read is seen only when that file changes again, or when the owner asks for a look, which reads everything. considered: a private list, asking the owner for access, recording which projects were read |
| D4 | What counts as a change | closed | The difference between the project and the template commit it came from, over the shared-file list of the update | loop-refine | clear-winner: the template's own newer changes stay out. considered: comparing with the newest template |
| D5 | Open tasks a project has solved | closed | Count as finds | loop-refine | clear-winner: the trial found three. considered: leave them out as already known |
| D6 | How it is proposed | closed | One question for the five strongest finds at most: all, only the ones named, none. Finds left over make the next look read everything again. Nothing is written in the repo before the answer | loop-refine | clear-winner: the owner sees the words before they are public. Accepted limit: without an owner board, a session that ends before the answer has landed means the look runs again. considered: a draft pull request that waits (project-post-check D3) |
| D7 | Where the date and a no are kept | closed | One entry per look in the task archive, with its date and the declined finds; it travels with the next pull request | loop-refine | clear-winner: no new file or field, and it stays out of projects. considered: `template` in `package.json` (shared, so it would collide in every project's update), the decision log (agents don't act on it), the owner board (not on every platform) |
| D8 | Privacy | closed | The repo gets a general description only; the question to the owner is the one place with a project's name; the lap that builds a find copies nothing. A security hole never goes on the task list: after a yes it is fixed first and described after | owner (task text) + loop-refine | considered: scrubbing names afterwards |
| D9 | One file or a new one | closed | A section in `template-update.md` | loop-refine | clear-winner: it reuses steps 1–3 there. considered: a separate reference |
| D10 | A template commit that changes no shared file | closed | No update is due: the check compares the shared paths since the recorded or skipped commit, and records nothing | orchestrator (2027-01-02) | It saves the owner an empty question; amends the check of project-post-check. considered: recording the newest commit as seen (a commit in the project for nothing) |
