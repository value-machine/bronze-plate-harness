# Debugging and Logging

## Logs

- Do not remove debugging logs until the user confirms they are no longer needed.
- Logs must pass lint, and can be switched off in production (for example `if (import.meta.env.VITE_DEBUG_API) { console.log(...) }`).

## API Troubleshooting

- Request errors: log the request (method, URL, params, headers without auth, body) before sending. Data issues: log the raw response. Redact tokens and PII, and ask the user for these logs.
- A response that always holds a round number of records (25, 50, 100, …) whatever the filter: suspect a pagination limit before the filter logic.

## Debugging Strategy

### Reductive Strategy (Bugs and New Features)

**Always simplify first**: When fixing bugs, implementing new features, or refactoring, always first simplify and reduce code.

- Default approach: Try to achieve the result by removing or simplifying existing code
- Only add code when: Simplification failed OR user explicitly gave permission to add code
- Prefer removing code over adding code
- Applies to: Bug fixes, feature requests, refactoring, and performance improvements

### User Testing Instructions

When asking the user to test something, give the next step for **both** outcomes — "If SUCCESS → X", "If FAILURE → Y" — including what to check or report.

## Scientific method debugging

Procedure: `.agents/skills/spec-debug-runtime/SKILL.md`. Bug-class library: `.agents/skills/spec-debug-runtime/references/patterns.md` (new entries go through `meta-learn-lessons`). This rule holds only the always-on parts above.
