export const OAUTH_LINKS = [
  // {
  //   label: 'Войти через Google',
  //   iconSrc: '/images/google.png',
  // },
  {
    label: 'Войти через Яндекс',
    iconSrc: '/images/yandex.png',
    href: import.meta.env.VITE_YA_OAUTH_URL,
  },
] as const;
