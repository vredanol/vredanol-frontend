import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { WATER_KEYS } from './const';
import type { AddWaterRequest, AddWaterResponse } from './dto';

export const useAddWaterMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ payload }: AddWaterRequest) => {
      const response = await apiClient<AddWaterResponse>(
        API_ENDPOINTS.ME.WATER.ADD,
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );
      return response;
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: WATER_KEYS.ALL });
    },
  });
};
