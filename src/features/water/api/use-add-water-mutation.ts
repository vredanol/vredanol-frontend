import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { WATER_KEYS } from './const';
import type {
  AddWaterRequest,
  AddWaterResponse,
  GetWaterResponse,
} from './dto';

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
    onMutate: async (newWater) => {
      await queryClient.cancelQueries({ queryKey: WATER_KEYS.ALL });

      const previousWater = queryClient.getQueryData<GetWaterResponse>(
        WATER_KEYS.ALL
      );

      if (previousWater) {
        queryClient.setQueryData<GetWaterResponse>(WATER_KEYS.ALL, {
          ...previousWater,
          value: previousWater.value + newWater.payload,
        });
      }

      return { previousWater };
    },
    onError: (_err, _newWater, context) => {
      if (context?.previousWater) {
        queryClient.setQueryData(WATER_KEYS.ALL, context.previousWater);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: WATER_KEYS.ALL });
    },
  });
};
