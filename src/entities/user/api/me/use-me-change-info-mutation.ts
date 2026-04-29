import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient, API_ENDPOINTS } from '@/shared/api';
import type { MeChangeInfoRequest, MeChangeInfoResponse } from './me.dto';
import { USER_QUERY_KEYS } from '../const';

export const useMeChangeInfoQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: MeChangeInfoRequest) => {
      const message = await apiClient<MeChangeInfoResponse>(
        API_ENDPOINTS.ME.CHANGE_INFO,
        {
          method: 'PATCH',
          body: JSON.stringify(data),
        }
      );

      return message;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEYS.me() });
    },
  });
};
