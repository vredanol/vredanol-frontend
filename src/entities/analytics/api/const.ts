export const ANALYTICS_KEYS = {
  ALL: ['analytics'] as const,
  ME_ANALYTICS: ({ from, to }: { from?: string; to?: string }) =>
    [...ANALYTICS_KEYS.ALL, 'me', { from: from || '', to: to || '' }] as const,
};

export const ANALYTICS_STALE_TIME = Infinity;
