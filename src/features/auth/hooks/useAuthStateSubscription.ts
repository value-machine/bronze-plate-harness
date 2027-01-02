import { useEffect } from "react";
import { getSupabase, isSupabaseConfigured } from "@/shared/services/supabaseService";
import { handleAuthStateChange } from "./useAuthSession";
import { cleanOAuthRedirectFromUrl } from "@/shared/utils/oauthUtils";
import type { User } from "@/features/auth/types/auth.types";

interface UseAuthStateSubscriptionOptions {
  /** `personId` is the session's user id, also for anonymous users (whose `user` is null). */
  onUserChange: (user: User | null, personId: string | null) => void;
  onLoadingChange: (loading: boolean) => void;
}

export const useAuthStateSubscription = ({
  onUserChange,
  onLoadingChange,
}: UseAuthStateSubscriptionOptions) => {
  useEffect(() => {
    if (!isSupabaseConfigured()) {
      return;
    }

    const supabase = getSupabase();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      cleanOAuthRedirectFromUrl();
      const { user: stateUser } = await handleAuthStateChange(session);
      onUserChange(stateUser, session?.user.id ?? null);
      onLoadingChange(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [onUserChange, onLoadingChange]);
};
