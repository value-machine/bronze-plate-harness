# Brief — Repeated corrections become standing preferences

Task: orchestrator thread (no app-tasks entry) · Lap: temp_job_owner-preferences · Harness: v0.44.0 (`d9dc842`)

## Problem
The owner gives the same correction in several sessions, because nothing records the first time and nothing turns the second into a standing preference.

## Research
Rung 3 (existing mechanisms). What exists: `meta-learn-lessons` already handles "owner corrections" and its home ladder puts guidance where it loads, but it starts from a mistake, has no record of a first remark that outlives the lap folder and gives the owner no list. `asking.md` § Visual decisions reads one preference from the vision, whose template text has no field for it. Decisions carry owner words in `DOC_DECISION_LOG.md` (about 170 KB: a record, too long to read for a similar remark).

## Success check
Given a remark that is already under "Heard once", an agent that hears it again in other words proposes it as a preference with the earlier date, asks once, and writes nothing before the yes; a first remark is recorded and not proposed.

## Owner test
none — skills and documentation only. Watch for: the second time you correct the same thing, a card should propose it.

## In scope
- One page, `documentation/DOC_OWNER_PREFERENCES.md`: confirmed preferences (dates, where applied) and "Heard once"
- One section in `meta-learn-lessons` and one trigger line in `AGENTS.md`, within the existing byte limit
- One sentence in `loop-ship`: a template fix says how existing projects get it
- The first list, confirmed by the owner

## Out of scope
- Will NOT do: a separate procedure file, scope tags, a count of misses, edits to onboarding or `lesson-procedure.md` — dropped for the lean version (D7)
- Will NOT do: any assistant memory feature, a per-session load of the list, a new skill or rule, a new validator — excluded
- Will NOT do: moving board answers into the repo ("Keep owner questions and answers in the repo too") — deferred
- Will NOT do: make directions cards visual — the separate lap brainstorm-thread owns that; the list only points to its result
- Will NOT touch: `.claude/rules/**`, byte limits, `src/config/app-tasks.json`

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `meta-learn-lessons` | mistake → reverse audit → home ladder → owner's yes → edit | one section in `SKILL.md` | ride — same ladder and consent |
| `documentation/` | permanent docs `DOC_*.md` | `DOC_OWNER_PREFERENCES.md` | new — the vision is about the product and ships as a placeholder; the decision log is history and too long to compare a remark with |
| `loop-ship` | PR opened in step 5 | one sentence before the preview URL | ride |
| Entry files | `AGENTS.md` § Defaults "The repo is the memory" | extend that line | ride |

Conflict to show the owner: `lesson-procedure.md` § 3 says "never start a new notes store"; "Heard once" is one.

## Foundation signals
- none

## Size
S — one section, one line, one sentence, one page. One lap.

## Decisions
`DECISIONS.md` rows D1–D7.
Claim check: 10 confirmed · 0 refuted · 1 unverifiable (narrowed: corrections do land in a lap plan's Notes, but that folder is removed after the lap and nothing reads it for repeats)

## Plan
Acceptance test: two fresh read-only agents get the repo and one owner remark each (first remark / second remark in other words) and say what they would do; before the change neither finds a place to look.
1. Proposal to the orchestrator; wait for the yes — gate: owner's answer
2. Apply the protected edits with the script in `PROTECTED_EDITS.md`, then the unprotected files — gate: sync, validate:docs, validate:skills, validate:structure, test:classify
3. Acceptance run, rule check, ship — gate: green CI
