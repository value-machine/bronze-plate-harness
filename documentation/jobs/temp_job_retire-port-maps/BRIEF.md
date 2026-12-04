# Brief — retire the port maps

Task: orchestrator request (harness simplification run, lap 5) · Lap: temp_job_retire-port-maps · Harness: v0.44.0

## Problem
Every skill carries a `references/PORT_MAP.md` that maps its text to v0.42.0 skills which no longer exist. Nothing reads the maps during work; one validator check keeps them alive, and every later edit to a reference would have to edit a map too.
Evidence / Workaround: harness simplification audit at `932caeb` (≈80 KB, 0 context) · workaround: none.

## Success check
No `PORT_MAP.md`, `baseline-sections.md` or `port-map-format.md` is left under `.agents/skills/`, no skill or doc tells an agent to write or check a port map, and `pnpm validate:skills` still rejects an uncatalogued folder, a planned row with a folder, and a built row without one.

## Owner test
none — harness files only; nothing changes in the app.

## In scope
- Delete the 21 port maps, the baseline snapshot and the format file.
- `scripts/validate-skills.cjs` and its test: drop the port-map check, the baseline reader and `--snapshot`.
- Pointers: catalog intro, `meta-write-skill` (description, Edges, steps, output, template tree, authoring), `meta-audit-harness` (description, In, step 3), the "Ported from … (v0.42.0)" header sentences, the fork adoption guide.

## Out of scope
- Will NOT touch: the old skill bodies kept as references (lap 6 and later), `.claude/rules/`, `AGENTS.md`, `src/config/app-tasks.json`.
- Will NOT do: remove the catalog's provenance column (D4).

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `.agents/skills/*/references` | port map per skill | deleted | ride |
| `scripts/validate-skills.cjs` | check 7 requires the maps | admission check only | ride |
| `meta-write-skill`, `meta-audit-harness` | write and audit port maps | steps and Edges | ride |

## Foundation signals
- none. Absorbed: none.

## Size
S — deletions, one script, pointer edits; one outcome.
Cut into laps: none.

## Plan
1. Delete the files; strip the header sentences.
2. Trim the validator and rewrite its fixtures (acceptance: `node --test scripts/validate-skills.test.cjs`).
3. Update pointers, the adoption guide and the decision log.
4. Sync mirrors; run the gate list.

## Ledger (no information loss)
| Removed | Where it lives now |
|---|---|
| 21 × `PORT_MAP.md`, `baseline-sections.md` | git, last at `4dac2b6`; which old skill became which: catalog "Replaces (v0.42.0)" column |
| `port-map-format.md` | git, last at `4dac2b6`; no longer a procedure |
| "Ported from `<skill>` (v0.42.0)" in 35 headers | catalog column; outside (MILA) attributions kept in place |
| Validator check 7, `--snapshot` | retired with the maps (D2) |
| `meta-write-skill` step 4, `meta-audit-harness` port-map check | retired with the maps (D2); the audit's no-information-loss pass is unchanged |

## Decisions
DECISIONS.md D1–D5.
