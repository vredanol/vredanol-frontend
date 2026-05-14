import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  GetProductsHistoryResponse,
  ReplaceProductsHistoryRequest,
  ReplaceProductsHistoryResponse,
} from './history.dto';
import { PRODUCTS_HISTORY_KEYS } from '@/entities/history';
import type { HistoryProduct } from '../types';
import { ANALYTICS_KEYS } from '@/entities/analytics';

type ReplaceProductsMutationVars = {
  replaceWith: ReplaceProductsHistoryRequest;
  historyProduct: HistoryProduct;
};

export const useReplaceProductsHistoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      historyProduct,
      replaceWith,
    }: ReplaceProductsMutationVars) => {
      const response = await apiClient<ReplaceProductsHistoryResponse>(
        API_ENDPOINTS.ME.HISTORY.REPLACE_PRODUCT(historyProduct.historyId),
        {
          method: 'POST',
          body: JSON.stringify(replaceWith),
        }
      );
      return response;
    },
    onMutate: async ({ historyProduct, replaceWith }) => {
      await queryClient.cancelQueries({ queryKey: PRODUCTS_HISTORY_KEYS.ALL });

      const previousHistory =
        queryClient.getQueriesData<GetProductsHistoryResponse>({
          queryKey: PRODUCTS_HISTORY_KEYS.ALL,
        });

      queryClient.setQueriesData(
        { queryKey: PRODUCTS_HISTORY_KEYS.ALL },
        (draft: GetProductsHistoryResponse | undefined) => {
          if (!draft) return draft;

          if (replaceWith === null) {
            return draft.filter(
              (item) => item.historyId !== historyProduct.historyId
            );
          }

          return draft.map((item) =>
            item.id === historyProduct.historyId
              ? { ...item, ...historyProduct }
              : item
          );
        }
      );

      return { previousHistory };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousHistory) {
        context.previousHistory.forEach(([queryKey, oldData]) => {
          queryClient.setQueryData(queryKey, oldData);
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ANALYTICS_KEYS.ALL });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_HISTORY_KEYS.ALL });
    },
  });
};
