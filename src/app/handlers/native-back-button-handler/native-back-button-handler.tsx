import { useEffect } from 'react';
// eslint-disable-next-line @conarti/feature-sliced/absolute-relative
import { App as CapacitorApp } from '@capacitor/app';
import { useRouter } from '@tanstack/react-router';
import { Capacitor } from '@capacitor/core';

const ROOT_PATHS = ['/'];

export const NativeBackButtonHandler = () => {
  const router = useRouter();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const backButtonListener = CapacitorApp.addListener(
      'backButton',
      ({ canGoBack }) => {
        const currentPath = router.state.location.pathname;
        const isRootPage = ROOT_PATHS.some((path) => currentPath === path);

        if (!canGoBack || isRootPage) {
          CapacitorApp.exitApp();
        } else {
          router.history.back();
        }
      }
    );

    return () => {
      backButtonListener.then((listener) => listener.remove());
    };
  }, [router]);

  return null;
};
