import { createContext, Fragment, useContext, ReactNode } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import type { AuthContextValue } from "@/features/auth/types/auth.types";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Everything below remounts when the signed-in person changes, so nothing of the previous person
 * stays in the query cache (QueryProvider sits below) or in component state.
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const auth = useAuth();

  return (
    <AuthContext.Provider value={auth}>
      <Fragment key={auth.personKey}>{children}</Fragment>
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};
