import { createFileRoute, redirect, Outlet } from '@tanstack/react-router';
import { useUserStore } from '@/entities/user';

export const Route = createFileRoute('/_protected')({
  beforeLoad: () => {
    if (!useUserStore.getState().isAuth) {
      throw redirect({ to: '/' });
    }
  },
  component: () => <Outlet />,
});
