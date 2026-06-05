import { useOauthLogin } from '@/features/auth';
import { getRouteApi } from '@tanstack/react-router';

const routeApi = getRouteApi('/_auth/ya-oauth');

export const YaOauth = () => {
  const { code } = routeApi.useSearch();

  useOauthLogin({ code, type: 'yandex' });

  return null;
};
