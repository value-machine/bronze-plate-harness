# Decisions — lesson-refresh-sizing

Job: `temp_job_lesson-refresh-sizing`
Updated: 2026-12-03

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Scope, split and consent | closed | Build the lesson refresh pass and the sizing test together in one PR; `.agents/skills/**` edits approved (meta-learn-lessons, meta-audit-harness, loop-plan fork checklist, whatever else the lap needs); `.claude/rules/**` still asked; the orchestrator merges on green | owner | Two questions in the orchestrator's session (2026-12-03 09:15 "Lesson refresh + sizing test", 09:58 "Yes, both together"), verified in its transcript. Rejected: sizing test first, refresh first, no skill edits |
| D2 | Home of the refresh pass | closed | A second job of `meta-learn-lessons` (`references/refresh.md`); `meta-audit-harness` calls it | loop-refine | clear-winner: meta-learn-lessons owns where lessons live and indexes them (lesson-procedure § 4); CE puts refresh in ce-compound for the same reason. Rejected: a new meta skill (a second owner for lessons); a meta-audit-harness lens only (it audits harness files against each other, not lessons against code) |
| D3 | What the refresh reads | closed | Indexed lessons (`Lessons:` lines, `docs(harness): lesson —` commits) plus the tier-3 area homes the ladder writes to (feature README decision lines, path-scoped rules, `spec-debug-runtime` patterns) | loop-refine | clear-winner: few lessons are indexed yet, and area homes hold most of them; checks (tier 2) prove themselves by running; skills and always-on rules are meta-audit-harness's coherence lens |
| D4 | What the refresh may apply without asking | closed | Citation fixes that keep the lesson's meaning (moved file, renamed symbol); every delete, narrowing, merge or move down the ladder goes to the owner first, batched in one table | loop-refine | clear-winner: meta-learn-lessons step 6 already says removals and narrowing are shown first; meta-audit-harness's gate batches rows the same way |
| D5 | Where the sizing test lives | closed | A section in `loop-plan/references/fork-checklist.md`, named in loop-plan step 3 | loop-refine | clear-winner: the checklist already decides what a plan builds (generality, no speculative platforms); a new reference would split that. Rejected: a rule (`.claude/rules/**`, always-on cost) |
| D6 | Sizing test failing cases | closed | A mechanism that fails is logged in `DECISIONS.md` as considered and not built, with its reason and what would change the call; uncertainty resolves toward building; a safeguard that would narrow requested behavior is an owner question, never a silent trim | loop-refine | CE CONCEPTS § Sizing test, mapped onto the lap ledger and asking.md |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-03 — D1 closed via owner (asked by the orchestrator)
- 2026-12-03 — D2–D6 closed via loop-refine (clear-winner)
