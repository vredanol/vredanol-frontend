import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { EXCLUDED_PRODUCTS_KEYS } from './const';
import type {
  AddExcludedProductRequest,
  AddExcludedProductResponse,
  GetExcludedProductsResponse,
} from './dto';
import type { ExcludedProduct } from '../types/excluded-product';
import { SCANS_HISTORY_KEYS } from '@/entities/history';

export const useAddExcludedProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productToAdd: ExcludedProduct) => {
      const apiPayload: AddExcludedProductRequest = {
        id: productToAdd.id,
        reason: productToAdd.reason,
      };

      const response = await apiClient<AddExcludedProductResponse>(
        API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
        {
          method: 'POST',
          body: JSON.stringify(apiPayload),
        }
      );
      return response;
    },
    onMutate: async (productToAdd) => {
      await queryClient.cancelQueries({
        queryKey: EXCLUDED_PRODUCTS_KEYS.ME(),
      });

      const previousExcludedProducts = queryClient.getQueryData(
        EXCLUDED_PRODUCTS_KEYS.ME()
      );

      queryClient.setQueryData(
        EXCLUDED_PRODUCTS_KEYS.ME(),
        (draft: GetExcludedProductsResponse | undefined) => {
          if (!draft) return productToAdd;

          return [productToAdd, ...draft];
        }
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
