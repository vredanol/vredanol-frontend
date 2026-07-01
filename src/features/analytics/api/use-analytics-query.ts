import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { ANALYTICS_KEYS, ANALYTICS_STALE_TIME } from '@/entities/analytics';
import type { GetAnalyticsResponse, GetAnalyticsParams } from './dto';

export const useAnalyticsQuery = (params: GetAnalyticsParams) => {
  return useQuery({
    queryKey: ANALYTICS_KEYS.ME_ANALYTICS(params),
    queryFn: async () => {
      const response = await apiClient<GetAnalyticsResponse>(
        API_ENDPOINTS.ME.ANALYTICS,
        {
          method: 'GET',
          params: params,
        }
      );
      return response;
    },
    staleTime: ANALYTICS_STALE_TIME,
  });
};
