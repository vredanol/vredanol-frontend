import type { User } from '../../types';
import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { useUserStore } from '../../model';
import { USER_QUERY_KEYS, USER_STALE_TIME } from '../const';

export const useMeQuery = () => {
  const setUser = useUserStore((state) => state.setUser);

  return useQuery({
    queryKey: [USER_QUERY_KEYS.me()],
    queryFn: async () => {
      try {
        const user = await apiClient<User>(API_ENDPOINTS.USER.ME, {
          method: 'GET',
        });

        setUser(user);
        return user;
      } catch (error) {
        setUser(null);
        throw error;
      }
    },
    staleTime: USER_STALE_TIME.ME,
    refetchOnWindowFocus: false,
    retry: false,
  });
};
