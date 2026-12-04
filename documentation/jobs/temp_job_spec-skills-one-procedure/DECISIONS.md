# Decisions — spec-skills-one-procedure

Job: `temp_job_spec-skills-one-procedure`
Updated: 2026-12-04

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | brief | closed | Building: one procedure for `spec-optimize-performance` and `spec-debug-runtime` (lap 6, part 1 of the simplification run): `SKILL.md` § Steps is the procedure, the references keep only guardrails and repo knowledge. Not: the other four spec skills (part 2), any change to when the skills trigger or who calls them. Size: S. | loop-refine | About 37 KB leaves the two skills' references. Owner test: none |
| D2 | Old skill bodies kept as references | closed | Shortened to what a step leans on: levels and outcomes, extraction gate, proportionality gate, before / after checks; intake, preflight, guardrails, Cursor Debug Mode | owner | Approved with laps 5–10 in the thread's chat. Each skill stated its procedure twice, and the old copy carried owner gates and report templates that `SKILL.md` overrides. Rejected: keep both (the model has to overrule the old copy on every run) |
| D3 | "Wait for user input" option menu in the performance reference | closed | Removed; the agent picks the level and option, the owner is asked only per the stop list | loop-refine | clear-winner: `SKILL.md` already said "Owner stops: stop list only". Rejected: keep the menu as an owner-direct mode (no recorded request for it) |
| D4 | Debug patterns from another app | closed | The N8N webhook entry is removed. Three entries (state vs URL, stale local copy, ON CONFLICT 42P10) are folded with their discriminators and tokens into the generic stale-closure and schema-mismatch classes, and the localStorage-on-logout entry is rewritten as a class without the other app's identifiers. Two entries that are real classes here (route guard before role loads, CORS preflight) lose the other app's identifiers | loop-refine | clear-winner: the file's own gate is "a bug class, not one incident", and none of the identifiers exist in `src/` or `supabase/`. Rejected: cut the PowerShell and Windows git entries too (they describe this repo's supported shells) |
| D5 | `references/strategy.md` | closed | Folded into `scientific-method.md` § Guardrails for every evidence loop ("smallest piece first"); file deleted | loop-refine | clear-winner: 0.7 KB with its own Calls condition. The `debugging` rule's pointer names the skill, not the file, so no rule edit |
| D6 | The 20 vendored `rules/` tips | closed | Kept | loop-refine | clear-winner: each is read one at a time on demand (about 0.5 KB), carries the repo mapping (TanStack, Workers, `@/`), and `skills-lock.json` tracks the adaptation. Rejected: cut them as model-native (the audit's suggestion; no measurable context cost to recover) |
