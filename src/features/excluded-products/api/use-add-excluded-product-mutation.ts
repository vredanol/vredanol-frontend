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
import {
  PRODUCTS_KEYS,
  type GetProductsDetailsResponse,
} from '@/entities/product';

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
          if (!draft) return draft;

          return [productToAdd, ...draft];
        }
      );

      await queryClient.cancelQueries({
        queryKey: PRODUCTS_KEYS.DETAILS(productToAdd.id),
      });
      const previousProductsDetails = queryClient.getQueryData(
        PRODUCTS_KEYS.DETAILS(productToAdd.id)
      );
      queryClient.setQueryData(
        PRODUCTS_KEYS.DETAILS(productToAdd.id),
        (draft: GetProductsDetailsResponse | undefined) => {
          if (!draft) return draft;

          return { ...draft, isExcluded: true };
        }
      );

      return { previousExcludedProducts, previousProductsDetails };
    },
    onError: (_error, productToAdd, context) => {
      if (context?.previousExcludedProducts) {
        queryClient.setQueryData(
          EXCLUDED_PRODUCTS_KEYS.ME(),
          context.previousExcludedProducts
        );
      }

      if (context?.previousProductsDetails) {
        queryClient.setQueryData(
          PRODUCTS_KEYS.DETAILS(productToAdd.id),
          context.previousProductsDetails
        );
      }
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });
    },
    onSettled(_response, _error, productToAdd) {
      queryClient.invalidateQueries({ queryKey: EXCLUDED_PRODUCTS_KEYS.ME() });
      queryClient.invalidateQueries({
        queryKey: PRODUCTS_KEYS.DETAILS(productToAdd.id),
      });
    },
  });
};
