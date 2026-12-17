# Decisions — research-ideate

Job: `temp_job_research-ideate`
Updated: 2026-12-17

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Scope | closed | Two new specialist skills, one for research and one for ideation, each the single home for its subject, plus the pointer changes in existing skills. Feedback intake (the guide's third part) is out | owner (board card `backlog--research-ideate`: "Twee nieuwe skills", 2026-12-17) | His yes covers the new skills and the pointer edits in `.agents/skills/**`. No rule or config file is edited in this lap |
| D2 | Names | closed | `spec-research-problem` and `spec-ideate-directions` | loop-refine | The skill template asks `spec-<verb>-<object>`, as the six existing specialists have. considered: `spec-research`, `spec-ideate` |
| D3 | When a research note is written, and where | closed | Rung 1 with no signal: one line, no note, at any size. From rung 2 up: the note, in `BRIEF.md` § Research (XS: `## Research` in `DECISIONS.md`; owner-direct: chat) | loop-refine | The guide marks the note's middle fields "rung 2 and up", so a rung 1 note would be three lines. considered: a separate `RESEARCH.md` per lap |
| D4 | XS laps | closed | Rung 1 and no note file; `Research: rung 1` in the `brief` row. A signal still climbs | loop-refine | Keeps the XS lane as cheap as xs-fast-lane D1 made it |
| D5 | Recommendation on a directions card | closed | Directions go floor first with no `recommended` flag; the agent's pick sits in a new card field `recommendation`, which the board shows folded shut under the options. Default: the floor | loop-refine | Read against `agent-behavior` § How to ask ("the recommended one first and labelled; implementation approaches from lightest to strongest"): the order follows its lightest-to-strongest clause and the label sits in the fold. A card stays within four options (three directions at most, then "None fits" moves to the message box). The rule is not edited; the orchestrator was told of this reading. considered: the open "Recommended" chip on the floor; a rule clause naming the exception |
| D6 | Intake check and research | closed | A decided change skips the directions and the "names a solution" signal; research still looks at the spot. For a problem or outside signal, `unknown` stays for what the outcome does not depend on and becomes a `Could not find` question where it does | owner brief + loop-refine | Narrows refine-intake-check D1 ("adds no owner question") by that one case |
| D7 | What a row records about alternatives | closed | A row names the alternatives weighed by label (`considered: A, B`) and gives the reason for the choice; it holds no verdict on the others and is never cited later to refuse one. For directions only the owner's pick and his words are recorded | loop-refine | Keeps the fork checklist's "name the alternatives" (refine-alternatives-check D1) as proof the enumeration happened. Ready check 5 now says "weighed" where it said "rejected" |
| D8 | When the owner picks a direction | closed | When two or more directions remain that differ in what users get (a true tie under the stop list). One direction, or a purely technical difference: the short form. Away switch: the floor, logged `agent-pick`. A direction resting on an assumed fact that more looking could settle is not offered; one resting on what the owner wants is | loop-refine | Keeps the number of owner questions near what refine-intake-check D1 intended. considered: asking whenever any deeper direction can be named |
| D9 | Reproducing a bug | closed | Research rung 1 calls `spec-debug-runtime` to reproduce; `loop-refine` no longer calls it directly | loop-plan | One caller for "look at the spot". `spec-debug-runtime` keeps `loop-build` and `loop-ship` as loop callers |
| D10 | Rule-fired outside looks | closed | Package search, precedent review and vendor research keep their rule triggers and their own procedure; the research skill names them as its rung 4 and each file says its depth is decided there | loop-plan | The triggers live in always-on rules, which this lap does not edit |
| D11 | Trim / streamline / reframe | closed | Removed from `spec-simplify-flow`; directions come from `spec-ideate-directions`. What a flow direction states (steps before → after, code complexity, what is removed or merged or defaulted, risk, scope) stays in `challenge.md` § Directions | owner brief | No-loss ledger: `BRIEF.md` § No-information-loss |
| D12 | `Could not find` questions and the stop list | closed | Asked as a decision card before anything is devised; with the away switch on it parks the lap | loop-refine | The stop list speaks of choices; this is a fact only the owner knows, like `spec-debug-runtime`'s evidence stop. The research skill asks it, with the possible answers as options. The rule is not edited |
| D13 | Board page | closed | `owner-board-page.md` renders `recommendation` as a closed fold and keeps line breaks in the context and option text | loop-build | A board published earlier shows the card without the fold until its page is republished once |
| D14 | Eval cases | closed | One case per new skill: research stops at rung 2 on a "can't find" note; ideation gives no directions without a research note | loop-build | Written in the `claude plugin eval` layout; not run in this lap (the runner needs the CLI's eval command and a sandbox) |
| D15 | Harness overview page | closed | The two skills are listed as `loop-refine` helpers in `harnessOverviewContent.ts` | loop-build | Required by the feature's drift test, which the full test run caught after merging main; CI on the PR runs only the tests of changed files |

## Open

None.

## Log

- 2026-12-17 — D1 closed via loop-backlog (asked, owner board)
- 2026-12-17 — D2–D14 closed via loop-refine / loop-plan / loop-build (clear-winner)
