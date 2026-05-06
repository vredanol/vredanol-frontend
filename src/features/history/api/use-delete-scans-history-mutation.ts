import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  GetScansHistoryResponse,
  DeleteScansHistoryRequest,
  DeleteScansHistoryResponse,
} from './history.dto';
import { SCANS_HISTORY_KEYS } from '@/entities/history';

export const useDeleteScansHistoryMutation = ({
  isOptimistic = true,
}: { isOptimistic?: boolean } = {}) => {
  const queryClient = useQueryClient();

  const invalidateCache = () =>
    queryClient.invalidateQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });

  return useMutation({
    mutationFn: async (scanIds: DeleteScansHistoryRequest) => {
      const response = await apiClient<DeleteScansHistoryResponse>(
        API_ENDPOINTS.ME.HISTORY.SCANS,
        {
          method: 'DELETE',
          body: JSON.stringify(scanIds),
        }
      );
      return response;
    },
    onMutate: async (deletedIds) => {
      if (!isOptimistic) {
        return { previousHistory: undefined };
      }

      await queryClient.cancelQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });

      const previousHistory =
        queryClient.getQueriesData<GetScansHistoryResponse>({
          queryKey: SCANS_HISTORY_KEYS.ALL,
        });

      queryClient.setQueriesData(
        { queryKey: SCANS_HISTORY_KEYS.ALL },
        (draft: GetScansHistoryResponse | undefined) => {
          if (!draft) return draft;

          return draft.filter((item) => !deletedIds.includes(item.scanId));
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
