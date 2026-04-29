import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { USER_QUERY_KEYS, USER_STALE_TIME } from '../const';
import type { GetFriendsResponse } from './me.dto';

export const useFriendsQuery = () => {
  return useQuery({
    queryKey: USER_QUERY_KEYS.friends(),
    queryFn: async () => {
      const response = await apiClient<GetFriendsResponse>(
        API_ENDPOINTS.ME.FRIENDS,
        {
          method: 'GET',
        }
      );
      return response;
    },
    staleTime: USER_STALE_TIME.FRIENDS,
  });
};
