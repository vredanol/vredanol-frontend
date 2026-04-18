import { useMutation, useQueryClient } from '@tanstack/react-query';
import { USER_QUERY_KEYS, useUserStore } from '@/entities/user';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import { useNavigate } from '@tanstack/react-router';

export const useLogoutMutation = () => {
  const setUser = useUserStore((state) => state.setUser);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await apiClient(API_ENDPOINTS.AUTH.LOGOUT, {
        method: 'POST',
      });
    },
    onSuccess: () => {
      navigate({ to: '/' });
      setUser(null);
      queryClient.resetQueries({ queryKey: USER_QUERY_KEYS.all });
    },
  });
};
