import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import type { ScanRequest, ProductScanResult } from '@/entities/scan';
import { SCANS_HISTORY_KEYS } from '@/entities/history';

export const useScanMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: ScanRequest) => {
      return await apiClient<ProductScanResult>(API_ENDPOINTS.SCAN.INDEX, {
        method: 'POST',
        body: JSON.stringify(request),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });
    },
  });
};
