# Decisions — scoped-rules-to-facts

Job: `temp_job_scoped-rules-to-facts`
Updated: 2026-12-04

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Consent for protected files | closed | Owner approved laps 0–4 with the question tool in the thread's chat | owner | |
| D2 | Passages that conflict with judgment | closed | Removed outright, not softened | owner | Owner, in the thread's chat: "Everything that conflicts with judgment should just be scrapped." Applied to the CLI test procedure that contradicted the environments section and the read-then-write limiter steps |
| D3 | RLS rules stay as prose and gain a check | closed | Three one-line rules plus "run the Supabase advisors after applying" | loop-plan | clear-winner: signals-backend D9 shows the prose alone was missed once and the advisor caught it. Rejected: cut the rules (a model knows them, but the record shows a miss); keep the full section with samples |
| D4 | `DOC_RULES_INDEX.md` § Rule Categories | closed | Removed; the file keeps the consistency matrix and the add-a-rule steps | loop-plan | clear-winner: the `AGENTS.md` catalog is the description SSOT, and the section had drifted again after the coherence audit corrected it. Rejected: regenerate it from rule headings (new tooling for a list nobody needs) |
| D5 | Rate-limit rule | closed | `.claude/rules/project-specific.md` removed until a real limiter exists; a future lap designs it fresh | owner | Owner's pick, relayed by the orchestrator, within the lap-4 consent given in the thread's chat. The repo has no Edge Functions, no `rate_limits` table and no limiter code. Rejected: keep about 1 KB of design choices as the intended design (the agent's recommendation) |

## Open

| id | topic | status | options briefly | blocked phase |
|----|-------|--------|-----------------|---------------|

## Log

- 2026-12-04 — D1, D2 closed (owner); D3, D4 closed via loop-plan (clear-winner); D5 closed (owner, via the orchestrator)
