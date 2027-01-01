# System skills

A large system of the app gets its own skill, `.agents/skills/system-<name>/`, so an agent can find its way in it without reading every file first. Run by [`loop-check`](../SKILL.md) at the end of every lap, before the PR, and read by [`loop-plan`](../../loop-plan/SKILL.md) before a change is planned. The owner isn't asked ([`agent-behavior` rule § Protected Files](../../../../.claude/rules/agent-behavior.md)).

## At the end of a lap

For each system the diff touches, list its folders yourself: one system often spans several features, and its server functions and migrations belong to it. Run `node scripts/validate-skills.cjs --system <path…>` on them.

| It says | Do |
|---|---|
| `Covered` | Compare the skill with the diff. Update it in this PR, or state in the check summary that it still holds |
| `Needs a system skill` | Write it in this PR |
| `No system skill needed` | Nothing, unless you had to read many files to understand the system: then write it anyway |

The numbers behind it (25 files, 2,500 lines, app plus server plus database) are starting estimates. A project that already has large systems needs no separate round: each one gets its skill in the first lap that touches it.

## What goes where

| Fact | Home |
|---|---|
| One feature: purpose, structure, dependencies, the owner's decisions | The feature's `README.md`, kept short, with a link to the system skill |
| How the parts of one system work together, across features, server and database | The system skill |
| What holds for the whole app: layers, providers, server state | `ARCHITECTURE.md` |

Move a fact that is in the wrong place; don't copy it. Leave out what one look at the code shows.

## Template

`pnpm validate:skills` checks this shape: exactly these sections, a description of at most 250 characters (every session loads it), only `SKILL.md` and `references/*.md`, and no path that doesn't exist. Write repo paths from the root, in backticks. The skill describes the app: it holds no instructions about how agents work, and the rules win where they differ. It has no row in the catalog.

```markdown
---
name: system-<name>
description: How <system> works, across <parts>. Use when planning or changing <the words people use for it>.
---

# system-<name>

<What the system does for the user, in two sentences.>

## Covers

- `src/features/<feature>/`
- `supabase/functions/<function>/`
- `supabase/migrations/*_<topic>.sql`

## Map

<Each part: what it is responsible for, and the file to open first.>

## How it works

<The main flows from trigger to result, naming where one part hands over to the next.>

## Never break

<What must stay true, and what goes wrong otherwise.>

## Common changes

<For each common change: the places to edit, in order, and how to check it.>

## Traps

<What misled someone before.>
```
