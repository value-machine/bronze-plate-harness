# Brief — Project post 1/3: a project can take over a template update

Task: Project post 1/3: a project can take over a template update · Lap: temp_job_project-post-update · Harness: v0.44.0 · Outcome: `project-post`, slice 1 of 3

## Problem
A project made from this template can't tell which template commit it has and finds no working instruction for taking over later improvements, so each update starts with detective work and depends on the owner explaining it.

## Research

```text
Research: taking over a template update (2027-01-01)
Rung reached: 4, done by the brainstorm (documentation/brainstorms/2027-01-01-project-post.md); this lap added git trials on scratch copies
Kind: change (the owner picked Down 2 plus Up 1)
The thing: the shared files a project got as a copy, and the commit they came from
Today's route: README § Step 3 adds a remote of a different repo and stops after `git fetch`; project E patches by hand
What exists: project E's four updates (commit titles name the template commit); cruft (records the commit, 3-way patch, skip list); `meta-intake-harness` (outside content through an inbox); `scripts/sync-agent-config.mjs` (regenerates both mirrors)
Looked at: full history of five copies, read-only; merges of template f056262 into A, C, E and G
Not looked at: copies made from another starting template
Assumptions: none
Could not find: none
```

Trial results:
- The first commit of a copy made with "Use this template" has the same file tree as one template commit: an exact match in all five copies checked (A, B, C, E, G). So a new copy records its commit by itself.
- `git apply --3way` (project E's way) refuses the whole patch when a project removed or moved away one shared file (G). A cherry-pick of one temporary commit does the same 3-way merge and reports such a file as one more collision.

## Success check
An agent in a project that lacks the procedure reads it from the template and follows it. Afterwards the files that are never touched are byte-identical, every line the project had added to a shared file is still there or its removal is explained, all other shared files equal the template's, the new commit is recorded, the project's own checks pass, and a second run finds nothing to do.

## Owner test
none — skills, docs and settings; nothing shows in the app

## In scope
- The record: `template` in `package.json` (`repository`, and `commit` once an update landed); before that, the copy's first commit is the record.
- One short procedure in `meta-intake-harness`: find the recorded commit (also for older copies), merge shared files only, combine collisions, run the project's checks, one yes from that project's owner, one pull request, new commit recorded.
- The list of shared files, kept inside the procedure; everything else is never touched.
- First update of a project that lacks the procedure: the agent reads it from the template. Later updates do the same, so there is one route.
- README: the "future updates" lines replaced by the real way.

## Out of scope
- Will NOT do: checking for a newer template when work starts — deferred (slice 2; it can read the same record)
- Will NOT do: collecting fixes from projects — deferred (slice 3)
- Will NOT do: a script, a workflow, a new dependency, updates per release — excluded
- Will NOT do: a standing approval for protected files — excluded; one yes per update
- Will NOT touch: any other repo, the seeded tasks, the inbox route of `meta-intake-harness`

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| Harness intake skill (`meta-intake-harness`) | inbox drop → report → one yes → apply | SKILL.md steps, one new reference | ride — same job (outside harness content in, one yes), other source |
| README § Step 3 | fetches another repo, then stops | those lines | ride |
| `package.json` | no field or script records a copy's template commit (only the version number) | new `template` key | new — nothing records it today |

## Foundation signals
- none

## Size
S — one feature area (harness intake) plus README and `package.json`; no script, migration or app code.

## Decisions
DECISIONS.md rows D1–D8.
Claim check: 6 confirmed · 2 refuted (corrected) · 0 unverifiable

## Plan
Acceptance test (manual, scratch copies only): a fresh agent gets the README sentence and a copy of project C; A, E and a simulated fork are merged with the same commands.
1. Protected edits as one script, `scripts/temp_project-post-protected-edits.mjs` (exact-match replacements, deleted after use) — gate: clean run on a scratch copy; validate:skills, validate:docs, validate:structure, mirror check, harness_scan.
2. README, `AGENTS.md` pointer, `package.json` `template` — gate: format, docs, size ratchet.
3. Run the acceptance test and correct the procedure from what it finds — gate: each project's own checks.

## Result
| Copy | Collided files | Own checks after the update |
|---|---|---|
| A (only behind) | 0 | all green; the template's version of two unchanged feature folders and one page was needed for the stricter lint |
| C (own changes) | 8 | all green; done by an agent that had only the README sentence, then repeated with the final shared list |
| E (updated by hand before) | 2 | merge only; its last hand update was found in the commit titles |
| Simulated fork | 0 | merge only; own line kept |
