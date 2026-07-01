import type { OauthType } from '../../types';

export const OAUTH_LINKS = [
  // {
  //   label: 'Войти через Google',
  //   iconSrc: '/images/google.png',
  // },
  {
    label: 'Войти через Яндекс',
    iconSrc: '/images/yandex.png',
    type: 'yandex',
  },
] as const;

export const OAUTH_URLS: Record<OauthType, string> = {
  yandex: import.meta.env.VITE_YA_OAUTH_URL,
};
