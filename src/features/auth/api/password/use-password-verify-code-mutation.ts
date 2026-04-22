import {
  type PasswordVerifyCodeRequest,
  type PasswordVerifyCodeResponse,
} from './password.dto';
import { useMutation } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';

export const usePasswordVerifyCodeMutation = () => {
  return useMutation({
    mutationFn: async (data: PasswordVerifyCodeRequest) => {
      const message = await apiClient<PasswordVerifyCodeResponse>(
        API_ENDPOINTS.PASSWORD.VERIFY_CODE,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );

      return message;
    },
  });
};
