import { type PasswordResendVerifyCodeResponse } from './password.dto';
import { useMutation } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';

export const usePasswordResendVerifyCodeMutation = () => {
  return useMutation({
    mutationFn: async () => {
      const message = await apiClient<PasswordResendVerifyCodeResponse>(
        API_ENDPOINTS.PASSWORD.RESEND_CODE,
        {
          method: 'POST',
        }
      );

      return message;
    },
  });
};
