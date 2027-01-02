# Brief — New query cache when the signed-in person changes

Lap: temp_job_clear-on-user-change · Harness: v0.44.0

## Problem
The query cache is emptied only by the sign-out button, not by the other ways the signed-in person can change.

## Research
Rung 2. `logout()` was the only place that emptied the cache. `onAuthStateChange` delivers every user change, including changes from other tabs. `QueryClient.clear()` alone leaves mounted screens showing their last result, and a running mutation can still write afterwards. Supabase docs (auth-js 2.106.2): no other Supabase calls inside the callback.

## Success check
After any change of person, no query result, late answer or unsaved input of the previous person is on screen or in the cache; with the same person, nothing is cleared.

## Owner test
app — signing out in one tab also empties the other tab.

## In scope
- One place that gives a new person a new cache and newly mounted screens.

## Out of scope
- Will NOT do: clear browser storage of features a project adds — excluded, documented in the auth README.
- Will NOT touch: schema, auth model, dependencies.

## Edges
| Feature area | Loop today | Hook point | Ride / new |
|---|---|---|---|
| `features/auth` | auth event → `useAuthStateSubscription` → `useAuth` user state | the same event | ride — it sees every user change |
| `shared/context`, `shared/utils/queryClient` | `QueryProvider` around `AuthProvider`, one module-level client | provider order, client per mount | ride |
| `src/App.tsx` | provider nesting | swap the two providers | ride |

## Size
S — one feature area plus its direct neighbors.

## Decisions
DECISIONS.md rows D1–D4. Claim check: 7 confirmed · 1 refuted (reworded: the query client and Supabase client are the only module-level holders of personal data).

## Plan
Acceptance test: `tests/integration/userChange.test.tsx`
1. Whole-app tests, seen failing — done.
2. Person key from the auth event's user id, `AuthProvider` remounts below it, `QueryProvider` owns its client, `logout()` stops clearing — done. Gate: tests, types, lint, arch, structure.
3. Auth README, `ARCHITECTURE.md`, `DOC_TANSTACK_QUERY.md`, `DOC_TESTING.md` — done. Gate: docs and feature-docs validators.
