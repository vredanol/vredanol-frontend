import {
  type ResetPasswordRequest,
  type ResetPasswordResponse,
} from './password.dto';
import { useMutation } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';

export const usePasswordResetMutation = () => {
  return useMutation({
    mutationFn: async (data: ResetPasswordRequest) => {
      const user = await apiClient<ResetPasswordResponse>(
        API_ENDPOINTS.PASSWORD.RESET,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );

      return user;
    },
  });
};
