import { useMeQuery, useUserStore } from '@/entities/user';

export const useAuthState = () => {
  const { isLoading } = useMeQuery();
  const isAuth = useUserStore((state) => state.isAuth);

  return { isAuth, isLoading };
};
