import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { NATIVE_OAUTH_STATE } from '../const';

export const openOauthUrl = async (baseUrl: string): Promise<void> => {
  const url = new URL(baseUrl);

  if (Capacitor.isNativePlatform()) {
    url.searchParams.set('state', NATIVE_OAUTH_STATE);
    await Browser.open({ url: url.toString() });
  } else {
    window.location.href = url.toString();
  }
};
