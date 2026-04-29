import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { USER_QUERY_KEYS, USER_STALE_TIME } from '../const';
import type { GetUserProfileResponse } from './users.dto';

export const useUserProfileQuery = (id: string | number) => {
  return useQuery({
    queryKey: USER_QUERY_KEYS.profile(id),
    queryFn: async () => {
      const response = await apiClient<GetUserProfileResponse>(
        API_ENDPOINTS.USERS.PROFILE(id),
        {
          method: 'GET',
        }
      );
      return response;
    },
    staleTime: USER_STALE_TIME.USER_PROFILE,
  });
};
