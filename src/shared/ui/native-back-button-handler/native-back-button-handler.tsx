import { useEffect } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { useRouter } from '@tanstack/react-router';
import { Capacitor } from '@capacitor/core';

const ROOT_PATHS = ['/'];

export const NativeBackButtonHandler = () => {
  const router = useRouter();

  useEffect(() => {
    console.log('aaa');

    if (!Capacitor.isNativePlatform()) return;

    const backButtonListener = CapacitorApp.addListener(
      'backButton',
      ({ canGoBack }) => {
        console.log('backButton');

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
