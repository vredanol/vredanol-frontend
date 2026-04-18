export const HTTP_PREFIX = import.meta.env.DEV ? 'http://' : 'https://';

export const DOMAIN_NAME = import.meta.env.VITE_DOMAIN_NAME;

export const SITE_URL = HTTP_PREFIX + DOMAIN_NAME;
