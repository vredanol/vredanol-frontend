import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vredanol.app',
  appName: 'ВредаНоль',
  webDir: 'dist',
  server: {
    // TODO убрать в production
    url: 'http://127.0.0.1:5173',
    cleartext: true,
  },
};

export default config;
