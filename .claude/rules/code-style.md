# Code Style Standards

## Enforced by tooling (don't hand-check — run the command)

`pnpm format` (Prettier, `.prettierrc.json`) · `pnpm lint` / `pnpm lint:fix` (`eslint.config.js`, extends GTS — SSOT for hooks rules, feature import bans, hardcoded colors, query deps, complexity) · `pnpm type-check` (`strict` + `noUnusedLocals` / `noUnusedParameters`; prefix intentionally unused params with `_`) · `pnpm arch:check` (layers, cycles, `@/` alias; `.claude/rules/architecture.md`).

Pre-commit runs these on staged files; CI runs them in full. Fix errors; warnings are acceptable but don't add new ones.

## Naming

The single statement of how to name shared code and when a copy must be extracted. Other rules and skills point here; do not copy these thresholds anywhere else.

**When:** before adding or copying a function, hook, component, type, file, or feature folder, and before writing a placement line, example, glob, or router trigger that tells later work where that kind of code goes. A small edit, a one-off, and "match the neighboring file" all still apply.

- **F1 — Name by role, not by caller.** A shared mechanism is named for what it does (`useRadialMenu`), not for its first consumer (`useTradeOrbit`). A feature-specific name fits only code that truly belongs to that one feature. Test titles may name the scenario (`should … when …`). Vague names (`handleData`, `processItem`, `ThingManager`) don't count as role names.
- **F2 — Notice at 2, extract at 3 and beyond.**
  1. **First copy:** a specific name is fine. If it is plausibly a reusable mechanism (menu, timer, queue, layout primitive, or a similar shared widget), use the role name from the start.
  2. **Second copy:** allowed. Leave a visible marker (a comment or tracked TODO) naming the other copy, so the next agent sees the pattern.
  3. **Third copy and every one after:** not allowed. Pull the shared part into one place named for its role, even when leaving the copies would be simpler.

  These don't override F2: "skip small changes", "don't over-engineer a one-off", "prefer duplication", "match neighboring names", "mirror the closest implementation". Matching an existing file means matching its layer and folder. Do not copy a neighbor's feature prefix onto a shared mechanism.
- **F3–F6 — at extraction, rename or guidance time.** Before extracting shared logic, renaming, or writing a placement line, example, glob or router trigger, read `.agents/skills/loop-check/references/naming-extraction.md` and follow it: a naming pass at the new reuse level with no alias named after the first consumer (F3); every reference in `AGENTS.md`, the router, skills and rules updated in the same change, which needs no separate approval (F4, `.claude/rules/agent-behavior.md` § Protected Files); guidance cites roles and locations (F5); patterns match categories, never an instance name (F6).

**Unchanged by this section:** layer rules, complexity limits, and the ban on speculative extracts it doesn't require. `spec-optimize-performance` owns hotspot design, not these thresholds.

**Syntax:**

- Files: components `ItemList.tsx`, hooks `useItems.ts`, services `itemService.ts`, types `item.types.ts` (case and suffix only — not destinations).
- **Generic core, contextual edge:** a reusable control takes its role name from the skill (e.g. `TextInput`); context (`label`, validation, data binding) stays in props, the caller, or a thin wrapper (e.g. `ItemDescriptionField`). No plugin registries or unused ports until a second consumer exists.

## TypeScript

- `any` and un-awaited promises are lint errors (`pnpm lint`). Last resort for a third-party gap: `// eslint-disable-next-line @typescript-eslint/no-explicit-any` with a one-line justification; mark an intentionally un-awaited promise with `void`.
- Explicit return types on exported and async functions; JSDoc on exported functions and types (explain *why*, not *what*).
- Services are pure functions — no React hooks.
- `import type` for types; prefer named exports. Before importing a package, confirm it is in `package.json` — types for wrapped libraries often come from the wrapper (e.g. TipTap via `@tiptap/react`).

## Reuse and extraction

- Search for an existing component/hook/utility before adding one, and say which ones you checked.
- When extracting to a new file, trace **every** usage of each moved state, setter, and function (watch error-clearing callbacks, resets, and setters used in handlers): each either moves with the extraction or is exposed in its return value/props. Then confirm every reference in the original file still resolves.

## Styling scope

Pick the scope of a styling change yourself — global tokens by default, since that is the usual intent — and state the scope you used when reporting the change. Ask only per `.claude/rules/agent-behavior.md` § When to ask (for example, when it conflicts with a recorded design decision).

| Scope | Where | Use for |
|-------|-------|---------|
| Global tokens | DTCG token files in `src/shared/theme/tokens/` → `pnpm tokens:build` (guide: `documentation/DOC_THEMING.md`) | Colors, radius, fonts, shadows, motion |
| Component | Kit variants (`cva`) in `src/components/common/<Name>/<Name>.tsx` | How every usage of a kit component (or one variant) looks |
| Instance | `className` on one usage (merge with `cn()`) | Layout and spacing only (margin, padding, position, width) — never colors or typography |

`radix-ui` is imported only by kit components in `src/components/common/` (enforced: `stack-port-radix`, `pnpm arch:check`).

## Complexity

ESLint warns above the thresholds in `eslint.config.js` (3 parameters → use an options object). Reduce with early returns, helper extraction and options objects; workflow: `.agents/skills/spec-optimize-performance/SKILL.md`.
