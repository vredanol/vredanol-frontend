import { NativeBackButtonHandler, NativeOauthHandler } from '@/shared/ui';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { createRootRoute, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

const RootLayout = () => (
  <>
    <Outlet />
    <NativeOauthHandler />
    <NativeBackButtonHandler />
    <TanStackRouterDevtools position="bottom-left" />
    <ReactQueryDevtools buttonPosition="bottom-right" />
  </>
);

export const Route = createRootRoute({ component: RootLayout });
