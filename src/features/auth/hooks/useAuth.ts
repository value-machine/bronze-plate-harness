import { useState, useEffect, useCallback, useMemo } from "react";
import { isSupabaseConfigured } from "@/shared/services/supabaseService";
import type { AuthContextValue, User } from "@/features/auth/types/auth.types";
import { initializeSession } from "./useAuthSession";
import { useAuthStateSubscription } from "./useAuthStateSubscription";
import { useAuthHandlers } from "./useAuthHandlers";
import { initialPersonScope, nextPersonScope } from "@/features/auth/services/personScope";

interface UseAuthResult extends AuthContextValue {
  /** Changes when the signed-in person is replaced; see `nextPersonScope`. */
  personKey: number;
}

export const useAuth = (): UseAuthResult => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [personScope, setPersonScope] = useState(initialPersonScope);

  const handleUserChange = useCallback((newUser: User | null, personId: string | null) => {
    setUser(newUser);
    setPersonScope((scope) => nextPersonScope(scope, personId));
  }, []);

  /** A sign-up awaiting confirmation sends no auth event, so the returned user counts too. */
  const handleReturnedUser = useCallback((newUser: User | null) => {
    setUser(newUser);
    if (newUser) {
      setPersonScope((scope) => nextPersonScope(scope, newUser.id));
    }
  }, []);

  const handleLoadingChange = useCallback((newLoading: boolean) => {
    setLoading(newLoading);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    const initAuth = async () => {
      const { user: initialUser, error: initError } = await initializeSession();
      if (initError) {
        setError(initError);
      } else {
        setUser(initialUser);
      }
      setLoading(false);
    };

    void initAuth();
  }, []);

  useAuthStateSubscription({
    onUserChange: handleUserChange,
    onLoadingChange: handleLoadingChange,
  });

  const handlers = useAuthHandlers({
    setUser: handleReturnedUser,
    setLoading,
    setError,
  });

  const setAuthError = useCallback((message: string | null) => {
    setError(message);
  }, []);

  return useMemo(
    () => ({
      user,
      loading,
      error,
      personKey: personScope.key,
      ...handlers,
      setAuthError,
    }),
    [user, loading, error, personScope.key, handlers, setAuthError]
  );
};
