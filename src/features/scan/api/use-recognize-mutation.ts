import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import type { ScanRecognizeRequest, ProductScanResult } from '@/entities/scan';
import { SCANS_HISTORY_KEYS } from '@/entities/history';

export const useRecognizeMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ScanRecognizeRequest) => {
      const formData = new FormData();
      formData.append('image', data.image);

      return await apiClient<ProductScanResult[]>(
        API_ENDPOINTS.SCAN.RECOGNIZE,
        {
          method: 'POST',
          body: formData,
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SCANS_HISTORY_KEYS.ALL });
    },
  });
};
