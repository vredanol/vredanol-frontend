import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { EXCLUDED_PRODUCTS_KEYS } from './const';
import type {
  GetExcludedProductsResponse,
  DeleteExcludedProductsRequest,
  DeleteExcludedProductsResponse,
} from './dto';

export const useDeleteExcludedProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (targetProductId: DeleteExcludedProductsRequest) => {
      const response = await apiClient<DeleteExcludedProductsResponse>(
        API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
        {
          method: 'DELETE',
          body: JSON.stringify(targetProductId),
        }
      );
      return response;
    },
    onMutate: async (targetProductId) => {
      await queryClient.cancelQueries({
        queryKey: EXCLUDED_PRODUCTS_KEYS.ME(),
      });

      const previousExcludedProducts = queryClient.getQueryData(
        EXCLUDED_PRODUCTS_KEYS.ME()
      );

      queryClient.setQueryData(
        EXCLUDED_PRODUCTS_KEYS.ME(),
        (draft: GetExcludedProductsResponse = []) =>
          draft.filter((product) => product.id !== targetProductId)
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
    onSettled() {
      queryClient.invalidateQueries({ queryKey: EXCLUDED_PRODUCTS_KEYS.ME() });
    },
  });
};
