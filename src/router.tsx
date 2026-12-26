import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { getGlobalStartContext } from "@tanstack/react-start";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  // Set by securityMiddleware in src/start.ts; undefined in the browser.
  const nonce = (getGlobalStartContext() as { nonce?: string } | undefined)?.nonce;

  const router = createRouter({
    routeTree,
    context: { queryClient },
    ...(nonce && { ssr: { nonce } }),
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
