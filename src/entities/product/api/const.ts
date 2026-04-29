export const PRODUCTS_KEYS = {
  ALL: ['products'] as const,
  CATALOG: (name: string) =>
    [...PRODUCTS_KEYS.ALL, 'catalog', String(name)] as const,
};

export const PRODUCTS_STALE_TIME = {
  CATALOG: 10 * 60 * 1000, // 10 минут
};
