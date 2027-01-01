# Decisions — system-skills

Job: `temp_job_system-skills`
Updated: 2027-01-01

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Name and registration | closed | `system-<name>` in `.agents/skills/`, registered by its own § Covers, not in the catalog | loop-plan | clear-winner; considered: catalog row, separate folder. The catalog controls agents and stays protected |
| D2 | When a system needs a skill | closed | More than 25 files or 2,500 lines, or app plus server plus database, or many files read to understand it | owner, relayed by the orchestrator | Three places, because a feature with its own table is ordinary |
| D3 | How a system is found | closed | The agent passes the system's folders; the script measures | loop-plan | considered: a repo-wide search by feature, function and table names. That was built first and dropped as needless complexity |
| D4 | Keeping the exception narrow | closed | Fixed sections, only `name` and `description`, only markdown in its own folder, no references to files that control agents | loop-plan | A script can't judge prose; the reviewer of the diff does |
| D5 | Existing projects | closed | Each large system gets its skill in the first lap that touches it | loop-plan | considered: a backlog task per system |
| D6 | Protected edits | closed | Applied by the orchestrator in `22bf527`, which holds the owner's board answer (card `backlog--system-skills`) | orchestrator | The approval reached this thread only as a relayed message, so the thread did not apply them. `agent-behavior` § Protected Files was also reworded to fit the size limit, without a change in meaning |

## Open

None.
