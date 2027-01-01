# Brief — Brainstorm threads with a visual page

Task: owner board card `backlog--brainstorm-thread` · Lap: temp_job_brainstorm-thread · Harness: v0.44.0

## Problem
The owner often asks for a brainstorm and never wants text only, but has to ask for the thread, the page and the saved copy each time.

## Research
Research: brainstorm threads — rung 1, no signal (a decided change) · Kind: change

## Success check
An agent on a host without artifacts or threads, given only "brainstorm this …", produces researched options as a self-contained HTML page with a picture per option, a comparison and a recommendation, plus a markdown copy in the repo without the private detail from the prompt, and asks for the pick.

## Owner test
none — skill text only; nothing shows in the app.

## In scope
- `loop-orchestrate` starts a brainstorm thread in the owner's turn and hands over page and pick.
- `spec-research-problem` has a depth signal for a brainstorm.
- `spec-ideate-directions` owns the form: `references/brainstorm.md` (where it runs, file, page, check, pick → tasks), with one eval case.
- A home for the saved files: `documentation/brainstorms/`.

## Out of scope
- Will NOT do: a new skill — excluded (owner).
- Will NOT touch: router, `owner-board.md`, rules, `app-tasks.json` — other threads or not approved.
- Will NOT do: move `documentation/jobs/harness/2027-01-01-LESS_STEERING_IDEAS.md` — open tasks cite its path.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `loop-orchestrate` | starts sessions only for approved tasks | § Steps 3, one bullet | ride |
| `spec-ideate-directions` | ends in a directions card or the short form | § Output, third form | ride |
| `spec-research-problem` | depth by signals | § Signals, one line | ride |

## Foundation signals
none

## Size
S — three neighboring skills and one new reference.

## Decisions
DECISIONS.md D1–D10. Claim check: inline, by reading each named file.

## Plan
Acceptance test: a blank agent runs the success check's prompt in a scratch clone (manual script; the same prompt is the eval case `brainstorm-ends-in-a-page`).
1. Edit the three skills in a scratch copy — gate: `validate:skills`, `validate:docs`, `validate:structure`.
2. Dry run and independent review on the scratch copy; fix what they trip over.
3. Apply the protected edits from the scratch copy, sync the mirrors — gate: full checks, `test:classify`.
