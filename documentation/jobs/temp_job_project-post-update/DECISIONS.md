# Decisions — project-post-update

Job: `temp_job_project-post-update`
Updated: 2027-01-01

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Direction | closed | Update when work starts, plus the template collects; this lap is the update itself | owner (relayed by the orchestrator, 2027-01-01) | considered: do nothing, update when asked, nightly robot, one shared package; project reports |
| D2 | Where the commit is recorded | closed | `template` in `package.json`: `repository` in the template, `commit` added by the first update | loop-refine | clear-winner: no new file, no whitelist change, readable without Claude. considered: a new root file, `skills-lock.json` (an outside tool writes it), `src/config/git-workflow.json` (app source, other subject), commit titles only (project E; a squash merge can change them) |
| D3 | How a new copy gets it | closed | Nothing to do: the first commit of a "Use this template" copy has the same file tree as one template commit | loop-refine | clear-winner: exact in all five copies checked. considered: an onboarding step that writes it, a workflow that stamps every merge |
| D4 | Home of the procedure | closed | `meta-intake-harness`, one new reference | loop-refine | clear-winner: it already owns outside harness content and the words "update the harness". considered: a new skill, a `documentation/DOC_*.md` page |
| D5 | Which copy of the procedure an agent follows | closed | Always the template's newest one, read from the fetched commit | loop-refine | clear-winner: a project without the procedure then takes the same route as every other. considered: the project's own copy, with a separate first-time route |
| D6 | How the merge is made | closed | A temporary commit on top of the recorded template commit, cherry-picked without committing | loop-refine | clear-winner: `git apply --3way` refused the whole patch on one of four copies. considered: `git apply --3way` (project E), a script, cruft as a dependency |
| D7 | What is shared | closed | A named list of shared paths; everything else stays the project's. Inside `src/` only the dev task list (`src/features/tasks/`, `src/pages/tasks/`). The decision log stays the project's | loop-refine, after the orchestrator's review | A list of exceptions let in any new template file nobody thought of, and the decision log collided on every update. A new shared path the list misses shows in the pull request's "not taken" list. considered: everything except a list (project E's way), all of `src/` |
| D8 | Consent | closed | One yes per update from that project's owner, with the list of what changes | owner (relayed by the orchestrator, 2027-01-01) | considered: a standing exception for template updates |

## Log

- 2027-01-01 — D1, D8 closed by the owner; D2–D7 closed via loop-refine (clear-winner)
