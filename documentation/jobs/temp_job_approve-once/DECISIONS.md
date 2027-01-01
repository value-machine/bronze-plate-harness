# Decisions — approve-once

Job: `temp_job_approve-once`
Updated: 2027-01-01

## Closed

| id  | topic                   | status | choice                                                                          | source      | notes                                                                            |
| --- | ----------------------- | ------ | ------------------------------------------------------------------------------- | ----------- | -------------------------------------------------------------------------------- |
| D3  | What the record is for  | closed | Evidence for the check and the owner, never a key for a platform's safety check | loop-refine | clear-winner: Claude Code does not take repo text or relayed messages as consent |
| D4  | What a file list proves | closed | Script proves where, a read-only reviewer judges why                            | loop-refine | considered: script only, reviewer only, both                                     |

## Open

| id  | topic                                                      | status | options briefly                                                                                                                                          | blocked phase |
| --- | ---------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| D1  | Where the one yes is given                                 | open   | working session (recommended) / orchestrator chat / standing setting                                                                                     | build         |
| D2  | The limits: what one yes covers and what always comes back | open   | as in BRIEF § Design / tighter / leave as is                                                                                                             | build         |
| D5  | Build this at all?                                         | open   | don't build (agent's advice) / one line in `loop-orchestrate`: work that mainly changes rules or skills runs in the orchestrator's session / full design | build         |

D5: the owner asked in this thread (2027-01-01) what is lost by not doing it, and wants no complexity for a fix that is hyper-specific or may be solved by a later Claude version. Recorded cost of the problem: one incident (decision log § thread-consent). D1 and D2 lapse if the answer is "don't build".

**Outcome:** D5 closed by the owner in this thread, 2027-01-01: "Drop approve-once". Nothing is built; D1 and D2 lapse; thread-consent D1 and merge-is-pass D3 stay as they are.
