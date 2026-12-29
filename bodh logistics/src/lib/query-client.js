import { QueryClient } from "@tanstack/react-query";

export const queryClientInstance = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});