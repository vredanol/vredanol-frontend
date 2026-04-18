import {
  createRouter,
  RouterProvider as TanStackRouterProvider,
} from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen';
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  context: { queryClient },
  scrollRestoration: true,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export const RouterProvider = () => {
  return <TanStackRouterProvider router={router} />;
};
