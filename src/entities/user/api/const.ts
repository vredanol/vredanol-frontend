export const USER_QUERY_KEYS = {
  all: ['user'] as const,
  me: () => [...USER_QUERY_KEYS.all, 'session'] as const,
};

export const USER_STALE_TIME = {
  ME: 30 * 60 * 1000, // 30 минут
};
