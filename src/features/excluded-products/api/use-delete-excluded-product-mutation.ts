import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { EXCLUDED_PRODUCTS_KEYS } from './const';
import type {
  GetExcludedProductsResponse,
  DeleteExcludedProductsRequest,
  DeleteExcludedProductsResponse,
} from './dto';
import { SCANS_HISTORY_KEYS } from '@/entities/history';

export const useDeleteExcludedProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: DeleteExcludedProductsRequest) => {
      const response = await apiClient<DeleteExcludedProductsResponse>(
        API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
        {
          method: 'DELETE',
          body: JSON.stringify(request),
        }
      );
      return response;
    },
    onMutate: async (request) => {
      await queryClient.cancelQueries({
        queryKey: EXCLUDED_PRODUCTS_KEYS.ME(),
      });

      const previousExcludedProducts = queryClient.getQueryData(
        EXCLUDED_PRODUCTS_KEYS.ME()
      );

      queryClient.setQueryData(
        EXCLUDED_PRODUCTS_KEYS.ME(),
        (draft: GetExcludedProductsResponse = []) =>
          draft.filter((product) => product.id !== request.id)
      );

      return { previousExcludedProducts };
    },
    onError: (_error, _request, context) => {
      if (context?.previousExcludedProducts) {
        queryClient.setQueryData(
          EXCLUDED_PRODUCTS_KEYS.ME(),
          context.previousExcludedProducts
        );
      }
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });
    },
    onSettled() {
      queryClient.invalidateQueries({ queryKey: EXCLUDED_PRODUCTS_KEYS.ME() });
    },
  });
};
