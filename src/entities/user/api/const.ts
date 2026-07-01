export const USER_QUERY_KEYS = {
  all: ['user'] as const,
  me: () => [...USER_QUERY_KEYS.all, 'me'] as const,
  search: (name: string) => [...USER_QUERY_KEYS.all, 'search', name] as const,
  profile: (id: string | number) =>
    [...USER_QUERY_KEYS.all, 'profile', String(id)] as const,
  friends: () => [...USER_QUERY_KEYS.all, 'friends'] as const,
};

export const USER_STALE_TIME = {
  ME: 30 * 60 * 1000, // 30 минут
  SEARCH: 2 * 60 * 1000, // 2 минуты
  USER_PROFILE: 5 * 60 * 1000, // 5 минут
  FRIENDS: 5 * 60 * 1000, // 5 минут
};
