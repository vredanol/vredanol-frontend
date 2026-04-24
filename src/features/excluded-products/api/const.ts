export const EXCLUDED_PRODUCTS_KEYS = {
  ALL: ['excluded-products'] as const,
  ME: () => [...EXCLUDED_PRODUCTS_KEYS.ALL, 'me'] as const,
};

export const EXCLUDED_PRODUCTS_STALE_TIME = {
  ME: 10 * 60 * 1000, // 10 минут
};
