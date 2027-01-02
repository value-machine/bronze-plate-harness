import { useState, type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "@/shared/utils/queryClient";

interface QueryProviderProps {
  children: ReactNode;
}

/**
 * Wraps the app with TanStack Query's QueryClientProvider. Each mount owns its cache, so it must
 * sit inside AuthProvider, which remounts it when the signed-in person changes. Reach the client
 * with `useQueryClient()`; a module-level client would outlive the person it was filled for.
 * Devtools mount inside the router — see `QueryDevtoolsGate` in App.tsx.
 */
export const QueryProvider = ({ children }: QueryProviderProps) => {
  const [queryClient] = useState(createQueryClient);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};
