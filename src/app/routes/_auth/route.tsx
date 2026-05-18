import { createFileRoute, redirect, Outlet } from '@tanstack/react-router';
import { useUserStore } from '@/entities/user';

export const Route = createFileRoute('/_auth')({
  beforeLoad: async () => {
    const { checkAuthWithRefresh } = useUserStore.getState();

    const isAuthenticated = await checkAuthWithRefresh();

    if (isAuthenticated) {
      throw redirect({ to: '/profile', replace: true });
    }
  },
  component: () => <Outlet />,
});
