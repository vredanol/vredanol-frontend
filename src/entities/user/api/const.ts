export const USER_QUERY_KEYS = {
  all: ['user'] as const,
  me: () => [...USER_QUERY_KEYS.all, 'session'] as const,
};

export const USER_STALE_TIME = {
  ME: Infinity,
};
