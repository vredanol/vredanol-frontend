import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import { tanstackConfig } from '@tanstack/eslint-config';
import prettier from 'eslint-config-prettier/flat';
import checkFile from 'eslint-plugin-check-file';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
});

// Remove duplicate 'import' plugin from fsdConfig to prevent "Cannot redefine plugin 'import'" ESLint error
const fsdConfig = compat
  .extends('plugin:@conarti/feature-sliced/recommended')
  .map((config) => {
    if (config.plugins && config.plugins.import) {
      const { import: _, ...restPlugins } = config.plugins;
      return { ...config, plugins: restPlugins };
    }
    return config;
  });

// Route tsconfig check to actual configs instead of generic `project: true` which fails for Vite
const adjustedTanstackConfig = tanstackConfig.map((config) => {
  if (config.languageOptions?.parserOptions?.project) {
    return {
      ...config,
      languageOptions: {
        ...config.languageOptions,
        parserOptions: {
          ...config.languageOptions.parserOptions,
          project: ['./tsconfig.app.json', './tsconfig.node.json'],
        },
      },
    };
  }
  return config;
});

const eslintConfig = [
  ...adjustedTanstackConfig,
  prettier,
  ...fsdConfig,

  {
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      // kebab-case files rule
      'check-file/filename-naming-convention': [
        'error',
        {
          '**/*.{ts,tsx,js,jsx}': 'KEBAB_CASE',
        },
        {
          // allow files like auth-form.types.ts, button.const.ts
          ignoreMiddleExtensions: true,
        },
      ],

      // kebab-case folders rule
      'check-file/folder-naming-convention': [
        'error',
        {
          // src only
          'src/**/': 'KEBAB_CASE',
        },
      ],

      'import/no-cycle': 'off',
      'import/order': 'off',
      'import/consistent-type-specifier-style': 'off',
      'sort-imports': 'off',
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/require-await': 'off',
      'pnpm/json-enforce-catalog': 'off',
    },
  },

  // off fsd rules and naming conventions for router files
  {
    files: ['src/app/routes/**/*'],
    rules: {
      '@conarti/feature-sliced/layers-slices': 'off',
      '@conarti/feature-sliced/absolute-relative': 'off',
      '@conarti/feature-sliced/public-api': 'off',
      'check-file/filename-naming-convention': 'off',
      'check-file/folder-naming-convention': 'off',
    },
  },

  {
    ignores: [
      'eslint.config.js',
      'prettier.config.js',
      'src/shared/ui/kit/**/*.*',
      'node_modules/**',
      'dist/**',
      'android/**',
      'build/**',
      'src/app/routeTree.gen.ts',
      'public/mockServiceWorker.js',
    ],
  },
];

export default eslintConfig;
