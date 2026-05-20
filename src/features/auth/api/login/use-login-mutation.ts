import { type LoginRequest, type LoginResponse } from './login.dto';
import { useMutation } from '@tanstack/react-query';
import { useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { useNavigate } from '@tanstack/react-router';

export const useLoginMutation = () => {
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const user = await apiClient<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, {
        method: 'POST',
        body: JSON.stringify(data),
      });

      return user;
    },

    onSuccess: (user) => {
      console.log('setUser(user) login;', user);

      setUser(user);
      navigate({ to: '/profile' });
    },
  });
};
