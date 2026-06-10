import { useEffect } from 'react';
// eslint-disable-next-line @conarti/feature-sliced/absolute-relative
import { App as CapacitorApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { useNavigate } from '@tanstack/react-router';
import { OAUTH_SCHEME } from '@/features/auth';

export const NativeOauthHandler = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const listenerPromise = CapacitorApp.addListener('appUrlOpen', (event) => {
      if (!event.url.startsWith(`${OAUTH_SCHEME}://`)) return;

      Browser.close();
      const url = new URL(event.url);
      const nativePath = url.hostname;
      const code = url.searchParams.get('code') || undefined;

      navigate({
        to: `/${nativePath}`,
        search: { code },
      });
    });

    return () => {
      listenerPromise.then((listener) => listener.remove());
    };
  }, [navigate]);

  return null;
};
