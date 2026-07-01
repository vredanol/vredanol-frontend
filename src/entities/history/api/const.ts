export const PRODUCTS_HISTORY_KEYS = {
  ALL: ['products-history'] as const,
  ME: (from: string = '', to: string = '') =>
    [...PRODUCTS_HISTORY_KEYS.ALL, 'me', from, to] as const,
};

export const SCANS_HISTORY_KEYS = {
  ALL: ['scans-history'] as const,
  ME: (from: string = '', to: string = '') =>
    [...SCANS_HISTORY_KEYS.ALL, 'me', from, to] as const,
};

export const PRODUCTS_HISTORY_STALE_TIME = {
  ME: 10 * 60 * 1000, // 10 минут
};

export const SCANS_HISTORY_STALE_TIME = {
  ME: 10 * 60 * 1000, // 10 минут
};
