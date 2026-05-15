import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vredanol.app',
  appName: 'ВредаНоль',
  webDir: 'dist',
  server: {
    url: 'http://192.168.56.1:5173', // локальный IP в Wi-Fi сети
    cleartext: true,
  },
};

export default config;
