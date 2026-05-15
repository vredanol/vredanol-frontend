import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import type { ScanRecognizeRequest, ProductScanResult } from '@/entities/scan';
import { SCANS_HISTORY_KEYS } from '@/entities/history';

export const useRecognizeMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ScanRecognizeRequest) => {
      return await apiClient<ProductScanResult>(API_ENDPOINTS.SCAN.RECOGNIZE, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });
    },
  });
};
