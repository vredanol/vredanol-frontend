import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { WATER_KEYS, WATER_STALE_TIME } from './const';
import type { GetWaterResponse } from './dto';

export const useWaterQuery = () => {
  return useQuery({
    queryKey: WATER_KEYS.ALL,
    queryFn: async () => {
      const response = await apiClient<GetWaterResponse>(
        API_ENDPOINTS.ME.WATER.INDEX,
        {
          method: 'GET',
        }
      );
      return response;
    },
    staleTime: WATER_STALE_TIME,
  });
};
