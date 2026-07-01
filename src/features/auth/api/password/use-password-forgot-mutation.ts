import {
  type ForgotPasswordRequest,
  type ForgotPasswordResponse,
} from './password.dto';
import { useMutation } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';

export const useForgotPasswordMutation = () => {
  return useMutation({
    mutationFn: async (data: ForgotPasswordRequest) => {
      const message = await apiClient<ForgotPasswordResponse>(
        API_ENDPOINTS.PASSWORD.FORGOT,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );

      return message;
    },
  });
};
