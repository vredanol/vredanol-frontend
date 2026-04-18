import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { type User, useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type { RegisterSchema } from './register.dto';

export const useRegisterMutation = () => {
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (data: RegisterSchema) => {
      const user = await apiClient<User>(API_ENDPOINTS.AUTH.REGISTER, {
        method: 'POST',
        body: JSON.stringify(data),
      });

      return user;
    },
    onSuccess: (user) => {
      setUser(user);
      navigate({ to: '/profile' });
    },
  });
};
