import {
  type OauthLoginRequest,
  type OauthLoginResponse,
} from './oauth-login.dto';
import { useMutation } from '@tanstack/react-query';
import { useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { useNavigate } from '@tanstack/react-router';

export const useOauthLoginMutation = () => {
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (data: OauthLoginRequest) => {
      const user = await apiClient<OauthLoginResponse>(
        API_ENDPOINTS.AUTH.OAUTH_LOGIN,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );

      return user;
    },

    onSuccess: (user) => {
      setUser(user);
      navigate({ to: '/profile' });
    },
  });
};
