# Decisions — card-guard

Job: `temp_job_card-guard`
Updated: 2027-01-01

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | No card guard | closed | The script, hook and page fallback that would refuse a broken card are not built; only the board instructions are corrected | owner (chat, 2027-01-01: left the choice to the agent's best estimate) | board-links already made a decision answerable in any state the agent isn't acting on. The hook would depend on tool names that change and would recognise the board by guesswork. Still possible: a decision without options shows nothing to pick, and a card without `lap` isn't shown; neither has been seen. Reopen when one is. |
| D2 | Brief, and how the board instructions name tools | closed | Building: board steps that name actions, with the tool names as a dated example, and a page template that is a complete HTML document. Not: a card guard. Size: XS. | loop-refine | clear-winner; considered: swapping in the new tool names only. Success check: no step depends on a tool name, and the template opens at phone width when served as is · Owner test: none: nothing shows in the app · Edge: owner board skill — ride · Research: rung 1, no signal · Consent for `owner-board.md` and `owner-board-page.md`: the same owner message as D1 |
| D3 | Page layout on a phone | closed | A plain `width=device-width` viewport, no `viewport-fit=cover` | loop-plan | clear-winner; considered: `viewport-fit=cover` with safe-area padding. Without `cover` the browser keeps the page inside the safe area, so no padding is needed. |

## Plan

Acceptance test: `scripts/owner-board-page.test.cjs` › "should be a complete document when a host serves the file as is"
1. Edit both files, raise the page version to 2, sync the mirror — gate: `pnpm test:classify`, `pnpm validate:docs`, `pnpm validate:skills`, a phone-width browser check.
