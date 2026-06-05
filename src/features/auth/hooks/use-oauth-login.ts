import { useEffect } from 'react';
import { useOauthLoginMutation } from '../api';
import type { OauthCode } from '../types';
import { useNavigate } from '@tanstack/react-router';
import { toast } from '@/shared/ui/kit';

export const useOauthLogin = (oauthCode: OauthCode): void => {
  const { mutateAsync } = useOauthLoginMutation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!oauthCode.code) {
      navigate({ to: '/login', replace: true });
      return;
    }

    const performLogin = async () => {
      try {
        await mutateAsync(oauthCode);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Ошибка при авторизации'
        );
        navigate({ to: '/login', replace: true });
      }
    };

    performLogin();
  }, [oauthCode, mutateAsync, navigate]);
};
