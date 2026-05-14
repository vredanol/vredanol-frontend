import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  GetProductsHistoryResponse,
  DeleteProductsHistoryRequest,
  DeleteProductsHistoryResponse,
} from './history.dto';
import { PRODUCTS_HISTORY_KEYS } from '@/entities/history';
import { ANALYTICS_KEYS } from '@/entities/analytics';

export const useDeleteProductsHistoryMutation = ({
  isOptimistic = true,
}: { isOptimistic?: boolean } = {}) => {
  const queryClient = useQueryClient();

  const invalidateCache = () =>
    queryClient.invalidateQueries({ queryKey: PRODUCTS_HISTORY_KEYS.ALL });

  return useMutation({
    mutationFn: async (historyIds: DeleteProductsHistoryRequest) => {
      const response = await apiClient<DeleteProductsHistoryResponse>(
        API_ENDPOINTS.ME.HISTORY.PRODUCTS,
        {
          method: 'DELETE',
          body: JSON.stringify(historyIds),
        }
      );
      return response;
    },
    onMutate: async (deletedIds) => {
      if (!isOptimistic) {
        return { previousHistory: undefined };
      }

      await queryClient.cancelQueries({ queryKey: PRODUCTS_HISTORY_KEYS.ALL });

      const previousHistory =
        queryClient.getQueriesData<GetProductsHistoryResponse>({
          queryKey: PRODUCTS_HISTORY_KEYS.ALL,
        });

      queryClient.setQueriesData(
        { queryKey: PRODUCTS_HISTORY_KEYS.ALL },
        (draft: GetProductsHistoryResponse | undefined) => {
          if (!draft) return draft;

          return draft.filter((item) => !deletedIds.includes(item.historyId));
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
      if (!isOptimistic) {
        invalidateCache();
      }
    },
    onSettled: () => {
      if (isOptimistic) {
        invalidateCache();
      }
    },
  });
};
