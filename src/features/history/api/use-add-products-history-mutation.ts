import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  AddProductsHistoryRequest,
  AddProductsHistoryResponse,
  GetScansHistoryResponse,
} from './history.dto';
import { PRODUCTS_HISTORY_KEYS, SCANS_HISTORY_KEYS } from '@/entities/history';
import { ANALYTICS_KEYS } from '@/entities/analytics';

export const useAddProductsHistoryMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: AddProductsHistoryRequest) => {
      const response = await apiClient<AddProductsHistoryResponse>(
        API_ENDPOINTS.ME.HISTORY.PRODUCTS,
        {
          method: 'POST',
          body: JSON.stringify(request),
        }
      );
      return response;
    },
    onMutate: async (request) => {
      await queryClient.cancelQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });

      const previousScans = queryClient.getQueriesData<GetScansHistoryResponse>(
        {
          queryKey: SCANS_HISTORY_KEYS.ALL,
        }
      );

      queryClient.setQueriesData(
        { queryKey: SCANS_HISTORY_KEYS.ALL },
        (draft: GetScansHistoryResponse | undefined) => {
          if (!draft) return draft;

          return draft.map((scan) =>
            request.some((item) => item.scanId === scan.scanId)
              ? { ...scan, addedAt: new Date().toISOString() }
              : scan
          );
        }
      );

      return { previousScans };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousScans) {
        context.previousScans.forEach(([queryKey, oldData]) => {
          queryClient.setQueryData(queryKey, oldData);
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ANALYTICS_KEYS.ALL });
      queryClient.removeQueries({ queryKey: PRODUCTS_HISTORY_KEYS.ALL });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });
    },
  });
};
