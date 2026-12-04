# Decisions — retire-port-maps

Job: `temp_job_retire-port-maps`
Updated: 2026-12-04

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | brief | closed | Building: retire the 21 port maps, the v0.42.0 heading baseline, the port-map format file and the validator check that requires them (lap 5 of the simplification run). Not: any change to what a skill tells an agent to do (laps 6–10). Size: S. | loop-refine | 79,594 bytes leave `.agents/skills/` (and the same again in the mirror). Owner test: none |
| D2 | Port maps after the port | closed | Retired. Reverses skill-loop D55: the maps guarded the port, which ended when the last v0.42.0 skill was deleted (skill-loop D64, D68) | owner | Rejected: keep them (never read during work, kept alive by one validator check, and "moved verbatim" stops being true as laps 6–10 shorten the references). The record stays in git: last commit with the maps is `4dac2b6` |
| D3 | Consent for protected files | closed | Owner approved laps 5–10, including the D55, D22 and D9 reversals, with the question tool in the thread's own chat | owner | The orchestrator's relayed yes alone was not used |
| D4 | Catalog provenance | closed | The catalog keeps its "Replaces (v0.42.0)" column and the retired table as the one provenance record; the validator no longer reads them | loop-refine | clear-winner: 2 KB, and it is the only place that says which old skill became which. Rejected: drop the column (loses the mapping the adoption guide points at) |
| D5 | "Ported from" header lines | closed | The sentence naming a v0.42.0 source is removed from 35 reference headers; the two lines naming TMI-apps/MILA as an outside source stay | loop-refine | clear-winner: outside attribution is provenance git does not hold. The catalog column covers the v0.42.0 mapping |
