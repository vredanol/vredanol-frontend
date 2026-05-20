import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type { RegisterResponse, RegisterRequest } from './register.dto';

export const useRegisterMutation = () => {
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (data: RegisterRequest) => {
      const user = await apiClient<RegisterResponse>(
        API_ENDPOINTS.AUTH.REGISTER,
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );
      return user;
    },
    onSuccess: (user) => {
      console.log('setUser(user) login;', user);
      setUser(user);
      navigate({ to: '/profile' });
    },
  });
};
