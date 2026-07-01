import type { CapacitorConfig } from '@capacitor/cli';

const isDev = process.env.NODE_ENV !== 'production';

const config: CapacitorConfig = {
  appId: 'com.vredanol.app',
  appName: 'ВредаНоль',
  webDir: 'dist',
  ...(isDev && {
    server: {
      url: 'http://127.0.0.1:5173',
      cleartext: true,
    },
  }),
  plugins: {
    SplashScreen: {
      launchShowDuration: 200,
      backgroundColor: '#f4f6f6',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
    },
    ScreenOrientation: {
      default: 'portrait',
    },
    CapacitorHttp: {
      enabled: true,
    },
  },
};

export default config;
