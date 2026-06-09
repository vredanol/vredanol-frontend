import { useEffect } from 'react';
// eslint-disable-next-line @conarti/feature-sliced/layers-slices
import { App as CapacitorApp } from '@capacitor/app';
import { useNavigate } from '@tanstack/react-router';
import { Browser } from '@capacitor/browser';

export const NativeOauthHandler = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const listenerPromise = CapacitorApp.addListener('appUrlOpen', (event) => {
      if (event.url.includes('/ya-oauth')) {
        Browser.close();
        const url = new URL(event.url);
        const code = url.searchParams.get('code') || undefined;

        navigate({
          to: '/ya-oauth',
          search: { code },
        });
      }
    });

    return () => {
      listenerPromise.then((listener) => listener.remove());
    };
  }, [navigate]);

  return null;
};
