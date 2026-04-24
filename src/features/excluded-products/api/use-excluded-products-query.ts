import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { EXCLUDED_PRODUCTS_KEYS, EXCLUDED_PRODUCTS_STALE_TIME } from './const';
import type { GetExcludedProductsResponse } from './dto';

export const useExcludedProductsQuery = () => {
  return useQuery({
    queryKey: [...EXCLUDED_PRODUCTS_KEYS.ME()],
    queryFn: async () => {
      const response = await apiClient<GetExcludedProductsResponse>(
        API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
        {
          method: 'GET',
        }
      );
      return response;
    },
    staleTime: EXCLUDED_PRODUCTS_STALE_TIME.ME,
  });
};
