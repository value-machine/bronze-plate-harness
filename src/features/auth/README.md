# Auth Feature

User authentication and session management via Supabase.

## Purpose

- Email/password login, sign-up, and password reset
- Google OAuth sign-in (PKCE callback on `/`)
- Session persistence and auth state subscription
- Auth redirect and callback handling
- User profile query/mutation (TanStack Query)

## Structure

| Layer      | Path          | Purpose                                                                                                               |
| ---------- | ------------- | --------------------------------------------------------------------------------------------------------------------- |
| Hooks      | `hooks/`      | `useAuth`, `useAuthSession`, `useAuthRedirect`, `useAuthCallbackHandler`, `useUserProfileQuery`, `usePasswordRecovery` (reset-password link check)                       |
| Services   | `services/`   | `authService`, `authCallbackService`, `authErrorMessages`, `authValidation`, `userProfileService`, `authHandlerUtils`, `personScope` |
| Components | `components/` | `SignInPanel`, `EmailAuthForm`                                                                                        |
| Types      | `types/`      | `User`, `UserProfile`, `AuthContextValue`, credentials types                                                          |

**Cross-layout UI:** `ProfileMenu` lives in `@/layouts/ProfileMenu` (app-shell widget used by Topbar; layouts may compose features, `components/common` may not). Shared viewport/form layout tokens live in `@/shared/theme/appViewLayout`.

## Main API

### `useAuth()` / `useAuthContext()`

Returns:

`{ user, loading, error, login, signUp, logout, signInWithGoogle, requestPasswordReset, updatePassword, clearAuthError, setAuthError }`

- Requires Supabase configured (`isSupabaseConfigured()`). If not, `loading` becomes `false` and handlers no-op.
- Anonymous Supabase users are treated as logged out (`user === null`).
- Session is initialized on mount and kept in sync via `useAuthStateSubscription`.
- Context value and auth handlers are memoized so consumers re-render only when `user`, `loading`, `error`, or handler identity changes.

### When the signed-in person changes

- `useAuthStateSubscription` sees every user change: sign-in, sign-out, an expired session, and changes made in another tab. When a previous person leaves, `nextPersonScope` changes the key on everything below `AuthProvider`, which remounts with a new, empty query cache. This is the only place that does it, so `logout()` clears nothing itself.
- A sign-up that still waits for e-mail confirmation sends no auth event, so the user that `login` and `signUp` return counts as well.
- The comparison uses the Supabase user id, also for anonymous users. A first sign-in, a token refresh, and an anonymous user who signs up (same id) keep the cache and unsaved input.
- `QueryProvider` must stay inside `AuthProvider`, and the query client is reached with `useQueryClient()`, never from a module-level variable. An answer that arrives late for the previous person then lands in the old client, which no screen reads.
- Personal data kept outside React and the query cache (browser storage, module variables) is not covered: key it by user id or clear it there.
- The `onAuthStateChange` callback must not await other Supabase calls: Supabase warns that this can deadlock.

### User feedback policy

- **Form-blocking errors:** inline `Alert` (`src/components/common/Alert`) (sign-in panel, email form).
- **OAuth/callback errors:** `setAuthError` on auth context; shown on Home via single Alert.
- **Profile mutations:** none shipped; follow `documentation/DOC_TANSTACK_QUERY.md` § Example mutation (merge server response via `setQueryData`, no happy-path invalidation).

### Routes

- `/login` – dedicated sign-in page (redirects to `/` when already authenticated)
- `/reset-password` – password recovery from email link
- `/` – inline sign-in when logged out; primary OAuth PKCE callback handler. supabase-js exchanges the `?code=` itself while the client initializes, so `handleCodeExchange` first checks `hasSignedInSession()` and only exchanges when there is no signed-in session (a second exchange fails with "PKCE code verifier not found"). The Google return address is `<origin>/` (ends with a slash so `<origin>/**` redirect patterns match)
- `/auth/callback` – legacy OAuth callback (kept for backward compatibility)

## Dependencies

- `@/shared/services/supabaseService` – Supabase client, `isSupabaseConfigured`, and the `SupabaseUser` / `AuthError` types (only file allowed to import `@supabase/*`)
- `@/shared/utils/appOrigin` – absolute app URLs (basename-aware)
- `@/config/legal` – placeholder Privacy/Terms URLs (`LEGAL_ORIGIN`)
- `@/shared/hooks/useAuthBackendConfigured` – auth backend readiness for UI
- `@/shared/utils/userUtils` – `mapProviderUserToAppUser`
- `@/shared/utils/redirectUtils` – safe post-login redirect paths
- `@/shared/utils/queryKeys` – TanStack profile query keys

## Configuration checklist

- Supabase Redirect URLs: app origin (`getAppOrigin()`), full `/reset-password` URL
- Google OAuth provider enabled in Supabase
- Env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (or `VITE_SUPABASE_ANON_KEY`)
- Update `LEGAL_ORIGIN` in `src/config/legal.ts` when product URLs are available

## Testing

Colocated `*.test.ts(x)` under this feature; the user-change behavior is tested on the whole app in `tests/integration/userChange.test.tsx`; shared wrappers in `tests/test-utils.tsx`. See `documentation/DOC_TESTING.md`.

## Related

- `documentation/DOC_SUPABASE_GOOGLE_OAUTH.md` – Google Cloud + Supabase dashboard setup
- `documentation/DOC_MOBILE_LOCAL_DEV.md` – local device testing for OAuth
- `documentation/DOC_TANSTACK_QUERY.md` – profile query/mutation patterns
