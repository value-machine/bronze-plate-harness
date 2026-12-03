# Decisions — refine-progress-retitle

Job: `temp_job_refine-progress-retitle`
Updated: 2026-12-03

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Scope and consent | closed | Build the refine progress list and the orchestrator retitle in one lap and one PR; edits to loop-refine and loop-orchestrate (and their references) approved; other `.agents/skills/**` or `.claude/rules/**` edits go to the orchestrator first; the orchestrator merges on green | owner | Owner answered "Yes, edit the skills (Recommended)" in the orchestrator's session (2026-12-03 12:04), verified in its transcript |
| D2 | When the progress list is made | closed | At step 1 of every refine, in the host's task tool; none when the host has no task tool (never simulated in chat) | loop-refine | clear-winner: CE ce-brainstorm § 0.4 creates its spine once the tier is known and skips it for lightweight work, but loop-refine sizes only at step 8, and the list costs a few tool calls. Rejected: only from size S up (size unknown at step 1) |
| D3 | What the list shows | closed | One item per owner-visible step, verb first, five words or fewer, naming the outcome; a step that won't run is marked skipped with a renamed item, never just ticked; conditional steps (bug reproduction, a split question) get an item only when they happen | loop-refine | CE ce-brainstorm § 0.4 naming and skip rules |
| D4 | Who renames after a split | closed | The orchestrator, in step 3 *Backlog*: retitle the thread's task to the reported piece; *Set* then renames the session | loop-refine | one writer for task state and titles (orchestrator-parallel-laps D3, thread-titles D1) |
| D5 | Review fixes | closed | The orchestrator renames the session and any waiting thread in the same action as the retitle; skipped items add no chat line; step 5 counts under "Draft the brief"; conditional items named by outcome (`Pick one piece`, `Settle open questions`) | loop-check | Independent review: 0 blockers, 3 warnings, all fixed |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-03 — D1 closed via owner (asked by the orchestrator)
- 2026-12-03 — D2–D4 closed via loop-refine (clear-winner)
- 2026-12-03 — D5 closed via loop-check (review)
