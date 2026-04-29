import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { USER_QUERY_KEYS, USER_STALE_TIME } from '../const';
import type { SearchUsersParams, SearchUsersResponse } from './users.dto';

export const useSearchUsersQuery = (params: SearchUsersParams) => {
  return useQuery({
    queryKey: USER_QUERY_KEYS.search(params.name),
    queryFn: async () => {
      const response = await apiClient<SearchUsersResponse>(
        API_ENDPOINTS.USERS.SEARCH,
        {
          method: 'GET',
          params: { name: params.name },
        }
      );
      return response;
    },
    staleTime: USER_STALE_TIME.SEARCH,
  });
};
