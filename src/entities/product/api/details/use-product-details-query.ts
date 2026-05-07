import { useQuery } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import { PRODUCTS_KEYS, PRODUCTS_STALE_TIME } from '../const';
import type {
  GetProductDetailsRequest,
  GetProductsDetailsResponse,
} from './details.dto';

export const useProductDetailsQuery = ({ id }: GetProductDetailsRequest) => {
  return useQuery({
    queryKey: PRODUCTS_KEYS.DETAILS(id),
    queryFn: async () => {
      const response = await apiClient<GetProductsDetailsResponse>(
        API_ENDPOINTS.PRODUCTS.DETAILS(String(id)),
        {
          method: 'GET',
        }
      );
      return response;
    },
    staleTime: PRODUCTS_STALE_TIME.DETAILS,
  });
};
