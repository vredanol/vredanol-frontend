import { Capacitor } from '@capacitor/core';
import { getRouteApi } from '@tanstack/react-router';
import {
  NATIVE_OAUTH_STATE,
  OauthBridge,
  useOauthLogin,
} from '@/features/auth';

const routeApi = getRouteApi('/_auth/ya-oauth');

export const YaOauth = () => {
  const { code, state } = routeApi.useSearch();

  if (!Capacitor.isNativePlatform() && state === NATIVE_OAUTH_STATE) {
    return <OauthBridge nativePath="ya-oauth" code={code} />;
  }

  return <YaOauthProcessor code={code} />;
};

const YaOauthProcessor = ({ code }: { code?: string }) => {
  useOauthLogin({ code, type: 'yandex' });
  return null;
};
