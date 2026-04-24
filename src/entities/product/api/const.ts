export const PRODUCTS_KEYS = {
  ALL: ['products'] as const,
  CATALOG: () => [...PRODUCTS_KEYS.ALL, 'catalog'] as const,
};

export const PRODUCTS_STALE_TIME = {
  CATALOG: 10 * 60 * 1000, // 10 минут
};
