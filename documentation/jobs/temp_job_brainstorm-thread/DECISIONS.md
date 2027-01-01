# Decisions — brainstorm-thread

Job: `temp_job_brainstorm-thread`
Updated: 2027-01-01

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Scope and consent | closed | Every brainstorm the owner asks for runs in its own thread and ends in a visual page plus a file in the repo; extends `loop-orchestrate`, `spec-research-problem` and `spec-ideate-directions`, no new skill | owner (board card `backlog--brainstorm-thread`: "Yes, build it in", 2027-01-01) | The card's answer also approves the changes to those three skills. Read on the board by this lap |
| D2 | Home of the procedure | closed | `spec-ideate-directions/references/brainstorm.md`; the orchestrator gets one bullet that points there | loop-refine | The steps also hold where no orchestrator exists. considered: the steps inside `loop-orchestrate` |
| D3 | Where the files live | closed | `documentation/brainstorms/<date>-<slug>.md`, the same folder in the template and in every project | loop-refine | The whitelist already allows it, HTML included. `documentation/jobs/` allows no HTML and holds lap work that gets cleaned up; `jobs/harness/` would be wrong for a fork's product ideas. considered: those two, `documentation/temp/`. The first example stays in `jobs/harness/` because open tasks cite that path |
| D4 | Page without publishing | closed | The same HTML is saved next to the markdown file, self-contained | loop-refine | Where pages can be published only the markdown goes into the repo |
| D5 | Privacy of the saved file | closed | Treated as public in every project, whatever the repo's visibility | loop-refine | A private repo can be opened later with its history. Narrowing it to this template would need a visibility check per project |
| D6 | When the file lands | closed | Straight away, as an XS docs lap with no owner test; the pick lives in the tasks it creates | loop-check | The review found that holding the PR for the pick had no trigger and dead-ended under Model B. considered: a draft PR until the pick |
| D7 | The pick's card | closed | A plain decision card with the page link, recommended first; the page shows the recommendation in the open. The away switch doesn't pick | loop-refine | The owner asked for a recommendation on the page; the folded one (research-ideate D5) stays for directions cards inside a lap. `owner-board.md` needs no change |
| D8 | Options and unknowns | closed | Side-by-side ideas are allowed past the card's limit of three, best first, still without padding; an open `Could not find` line is shown on the page and doesn't stop the brainstorm | loop-refine / loop-check | The first brainstorm had eight useful ideas; the dry run hit an unknown only the owner could settle |
| D9 | Size of the instructions | closed | One short reference, no fixed file template, no ledger or release steps of its own | owner (relayed by the orchestrator, 2027-01-01: avoid needless complexity) | Cut after the dry run worked with a longer version |
| D10 | Known gap | closed | A brainstorm asked in a fresh chat is routed by the skill descriptions; `router` and `loop-map.md` don't name it | loop-check | Both are outside this lap's approval; reported to the orchestrator |

## Open

None.

## Log

- 2027-01-01 — D1 closed via loop-backlog (asked, owner board)
- 2027-01-01 — D2–D10 closed via loop-refine / loop-check (clear-winner; D9 relayed)
