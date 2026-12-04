# Decisions — spec-skills-one-procedure-2

Job: `temp_job_spec-skills-one-procedure-2`
Updated: 2026-12-04

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | brief | closed | Building: one procedure for `spec-reuse-package`, `spec-simplify-flow`, `spec-check-layer` and `spec-load-context` (lap 6, part 2 of the simplification run). Not: triggers, callers, the workaround shapes rubric or the alert template. Size: S. | loop-refine | About 29 KB leaves the four skills' references. Owner test: none. Consent and the reason: spec-skills-one-procedure D2 |
| D2 | Owner gates in the simplify references | closed | Removed: "which option should I implement", the context-questions gate, the should-we stop and "this skill owns execution" | loop-refine | clear-winner: `SKILL.md` already decides inside the loop by the fork checklist and asks once when the owner called it directly; the chosen option goes into the brief or plan and is built by `loop-build`. Rejected: keep them for owner-direct use (`SKILL.md` step 6 covers that case) |
| D3 | `spec-check-layer/references/procedure.md` | closed | Deleted; the core error, the unasked obligation and the ordering with the precedent review move into `SKILL.md` | loop-refine | clear-winner: the file restated `SKILL.md`, the architecture rule and the shapes rubric. Rejected: keep a short copy (a third statement of the same reflex) |
| D4 | Reuse examples from other stacks | closed | Removed (BullMQ, pypdf / PyMuPDF, non-JS manifests); the wins / costs shape of a recommendation stays as a rule | loop-refine | clear-winner: this repo is pnpm + TypeScript; `SKILL.md` has a repo example |
