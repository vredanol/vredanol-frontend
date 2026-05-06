import { useQuery } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  GetProductsHistoryParams,
  GetProductsHistoryResponse,
} from './history.dto';
import {
  PRODUCTS_HISTORY_STALE_TIME,
  PRODUCTS_HISTORY_KEYS,
} from '@/entities/history';

export const useProductsHistoryQuery = (params?: GetProductsHistoryParams) => {
  return useQuery({
    queryKey: PRODUCTS_HISTORY_KEYS.ME(params?.from, params?.to),
    queryFn: async () => {
      const response = await apiClient<GetProductsHistoryResponse>(
        API_ENDPOINTS.ME.HISTORY.PRODUCTS,
        {
          method: 'GET',
          params,
        }
      );
      return response;
    },
    staleTime: PRODUCTS_HISTORY_STALE_TIME.ME,
  });
};
