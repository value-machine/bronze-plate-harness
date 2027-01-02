# Decisions — clear-on-user-change

Job: `temp_job_clear-on-user-change`
Updated: 2027-01-02

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | How the previous person's data goes | closed | Everything below `AuthProvider` remounts with a new query client | loop-refine | clear-winner: it also covers open screens, unsaved input and late saves. considered: `clear()` in the auth subscription, `resetQueries()` |
| D2 | What counts as another person | closed | A different Supabase user id after a previous one; anonymous users count by their id | loop-refine | clear-winner: a first sign-in, a token refresh and an anonymous sign-up keep everything. considered: the app's `user`, which is null for anonymous users |
| D3 | The exported `queryClient` | closed | Removed; `useQueryClient()` reaches the client | loop-refine | clear-winner: a module-level client would outlive its person, and a project that still imports it gets a type error instead of a silent gap. considered: keeping it next to the new one |
| D4 | A sign-up that waits for e-mail confirmation | closed | The user that `login` and `signUp` return counts as the person too | loop-check | clear-winner: this state sends no auth event, so the later sign-out would otherwise keep everything. considered: only the auth event |
