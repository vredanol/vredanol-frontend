import { defineConfig, loadEnv } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { devtools } from '@tanstack/devtools-vite';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';
import path, { resolve } from 'node:path';
import { VitePWA } from 'vite-plugin-pwa';
import Sitemap from 'vite-plugin-sitemap';
import { visualizer } from 'rollup-plugin-visualizer';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [
      mode === 'development' && devtools(),
      tailwindcss(),
      tanstackRouter({
        target: 'react',
        autoCodeSplitting: true,
        routesDirectory: './src/app/routes',
        generatedRouteTree: './src/app/routeTree.gen.ts',
      }),
      react(),
      svgr(),
      babel({ presets: [reactCompilerPreset()] }),
      VitePWA({
        registerType: 'autoUpdate',
        manifest: {
          start_url: '/',
          name: 'ВредаНоль',
          short_name: 'ВН',
          description:
            'Приложение для контроля питания, подсчёта калорий и анализа состава продуктов. Учитывайте особенности здоровья и питайтесь осознанно.',
          theme_color: '#24b23e',
          background_color: '#f4f6f6',
          display: 'standalone',
          orientation: 'portrait',
          icons: [
            {
              src: 'pwa-64x64.png',
              sizes: '64x64',
              type: 'image/png',
            },
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
            },
            {
              src: 'maskable-icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          navigateFallbackDenylist: [/^\/\.well-known\//],
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,webp}'],
          globIgnores: ['stats.html'],
          navigateFallback: 'index.html',
        },
      }),
      Sitemap({ hostname: 'https://' + env.VITE_DOMAIN_NAME }),
      visualizer({
        gzipSize: true,
        brotliSize: true,
        filename: 'dist/stats.html',
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        ...(mode === 'production' && {
          '@tanstack/react-router-devtools': resolve(
            __dirname,
            'src/shared/lib/empty-component.ts'
          ),
          '@tanstack/react-query-devtools': resolve(
            __dirname,
            'src/shared/lib/empty-component.ts'
          ),
        }),
      },
    },
    server: {
      allowedHosts: [],
    },
  };
});
