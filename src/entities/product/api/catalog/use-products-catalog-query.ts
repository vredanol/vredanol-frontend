import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { PRODUCTS_KEYS, PRODUCTS_STALE_TIME } from '../const';
import type {
  GetProductsCatalogParams,
  GetProductsCatalogResponse,
} from './catalog.dto';

type UseProductsCatalogQueryOptions = {
  disabled?: boolean;
};

export const useProductsCatalogQuery = (
  params: GetProductsCatalogParams,
  options?: UseProductsCatalogQueryOptions
) => {
  return useQuery({
    queryKey: PRODUCTS_KEYS.CATALOG(params.name),
    queryFn: async () => {
      const response = await apiClient<GetProductsCatalogResponse>(
        API_ENDPOINTS.PRODUCTS.CATALOG,
        {
          method: 'GET',
          params: params,
        }
      );
      return response;
    },
    staleTime: PRODUCTS_STALE_TIME.CATALOG,
    enabled: !options?.disabled,
  });
};
