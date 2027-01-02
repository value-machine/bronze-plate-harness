/** Whose data the app may hold, and a key that changes when that person is replaced. */
export interface PersonScope {
  personId: string | null;
  key: number;
}

export const initialPersonScope: PersonScope = { personId: null, key: 0 };

/**
 * The scope after an auth event. The key changes only when a previous person leaves: a first
 * sign-in, a token refresh, and an anonymous user who signs up (same id) keep it.
 */
export const nextPersonScope = (scope: PersonScope, personId: string | null): PersonScope => {
  if (scope.personId === personId) {
    return scope;
  }
  return { personId, key: scope.personId === null ? scope.key : scope.key + 1 };
};
