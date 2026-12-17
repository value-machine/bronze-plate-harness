# Example run — both skills by hand

Run on the open backlog task "Decide whether the app uses anonymous sign-ins" (`src/config/app-tasks.json`), 2026-12-17. Working material for the owner to judge the two skills; not a decision.

## Research note (`spec-research-problem`)

```text
Research: anonymous session refused on every visit (2026-12-17)
Rung reached: 3, because the task names two solutions and no problem (rung 2), and the refusal
  comes from a setting in the Supabase project, which previews and production share (rung 3).
  No signal for rung 4: nothing here is made or used outside the app.
Kind: problem (the app does what it was built to do; the cause is not at the spot)
The thing: for a visitor, nothing. Someone who is not signed in sees the same app with or
  without an anonymous session.
Today's route: open the app without a session → the app asks Supabase for an anonymous session
  → Supabase refuses (422 anonymous_provider_disabled) → the visitor is shown as signed out.
  After signing out the app asks again.
What exists:
  - The request is made in two places: src/features/auth/hooks/useAuthSession.ts line 20
    (first load) and line 63 (auth state change with no session). Seen once each.
  - An anonymous user is treated as signed out: src/shared/utils/userUtils.ts
    (mapProviderUserToAppUser returns null) and authService.ts line 104. Seen in 2 places.
  - No code uses an anonymous user's identity: a search of src/ for is_anonymous,
    isAnonymousUser and "anonymous" finds only those filters and one role name (7 hits).
  - Error reporting works without any session (upsert_error_log is granted to anon,
    supabase/migrations/20261024081200_signals_tables.sql). Seen once.
  - The feedback insert policy admits every "authenticated" role and has no is_anonymous
    check (same migration, 1 policy). With anonymous sign-ins on, a guest could write
    feedback; signals-backend D6 recorded "signed-in users only".
  - The auth README lists "Anonymous sessions for unauthenticated visitors" as a purpose
    (line 9); onboarding.md § Shipped integrations has a keep-or-purge row for it.
  - Earlier: google-signin-return D4 saw the refusal and queued this task.
  - Backlog and archive: no other task needs a visitor identity. Vision: still DRAFT, silent.
Cause or need: the template asks for an anonymous session that no feature uses, and the
  project has that sign-in method off, so each visit makes refused requests
  (evidence: the task text and D4 for the refusal; the code for the rest).
Looked at: the auth feature (hooks, service, README), shared/utils, the one migration, the
  backlog and its archive, the decision log, onboarding.md, the vision.
Not looked at: the project's live auth setting (the management API answered 401 in this
  session); the refusal in a browser (no preview was opened); forks of this template.
Assumptions: "twice per page load" comes from the task text; it fits the two call sites but
  was not reproduced. That the setting is still off.
Could not find: none
```

## Directions (`spec-ideate-directions`)

Evidence, verbatim (task text): "The app asks Supabase for an anonymous session on every visit and Supabase refuses (anonymous_provider_disabled, HTTP 422), twice per page load."

Problem: every visit makes requests that are refused, for a session nothing uses.

Why-chain:
1. Each visit makes refused requests. (observed in google-signin-return D4; not reproduced now)
2. ← The app asks for an anonymous session whenever there is none. (code, two places)
3. ← The template ships anonymous sessions as a purpose of auth. (README, onboarding row)
4. ← A visitor might need an identity before signing up. (assumption about what the owner wants: nothing uses one, no task asks for one)

Directions, floor first:

**1. Stop asking for an anonymous session** (floor)
- Acts on: link 2.
- You see: nothing changes on screen; the refused requests are gone from every visit.
- Solves: the cause.
- Costs: the template no longer ships guest sessions; the README line and the onboarding row go with the call.
- Leaves open: a visitor has no identity before sign-up. Nobody uses one now.
- Size: 1 task.

**2. Turn guest sessions on, and make them safe**
- Acts on: link 4. Rests on the assumption that you want visitors to have an identity.
- You see: nothing yet; a later feature could keep something for a visitor and carry it over at sign-up.
- Solves extra: the refusal goes away without removing the feature, and guest features become possible.
- Costs extra: you switch the method on in Supabase (a job for you); a migration so feedback stays for signed-in users (signals-backend D6); guests can create accounts in bulk, so a limit or bot check must be decided. Needs your decision: it changes who counts as signed in.
- Leaves open: what a guest may keep. No feature asks yet.
- Size: 2 tasks.

The deepest link (can the step go away?) is direction 1 itself, so no third direction.

Fixed answers: **None fits** (your own direction, worked out the same way) · **Explore first** (research goes one rung deeper: how comparable apps use guest sessions).

Recommendation (folded on the board): direction 1. Nothing uses the session, and direction 2 can be picked later without loss.

## What the run showed

- Rung 1 alone would have said "remove the failing call". Rung 2 found that nothing uses the session; rung 3 found the feedback policy that direction 2 would open up.
- The live setting could not be read, so the note says so instead of assuming it.
