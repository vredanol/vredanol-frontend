import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  AddProductsHistoryRequest,
  AddProductsHistoryResponse,
} from './history.dto';
import { PRODUCTS_HISTORY_KEYS } from './const';

export const useAddProductsHistoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: AddProductsHistoryRequest) => {
      const response = await apiClient<AddProductsHistoryResponse>(
        API_ENDPOINTS.ME.HISTORY.PRODUCTS,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );
      return response;
    },
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: PRODUCTS_HISTORY_KEYS.ALL });
    },
  });
};
