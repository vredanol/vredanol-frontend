import { SITE_URL } from '../const';
import { joinPaths } from '../lib/utils';

const API_PREFIX = 'api';
const API_VERSION = 'v1';

export const API_ROOT_PATH = joinPaths(API_PREFIX, API_VERSION);

export const API_URL = joinPaths(SITE_URL, API_ROOT_PATH);

const API_SEGMENTS = {
  AUTH: 'auth',
  PASSWORD: 'auth/password',
  USERS: 'users',
  ME: 'me',
  ME_HISTORY: 'me/history',
  WATER: 'water',
  PRODUCTS: 'products',
  SCAN: 'scan',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    OAUTH_LOGIN: joinPaths(API_SEGMENTS.AUTH, 'oauth-login'),
    LOGIN: joinPaths(API_SEGMENTS.AUTH, 'login'),
    REGISTER: joinPaths(API_SEGMENTS.AUTH, 'register'),
    LOGOUT: joinPaths(API_SEGMENTS.AUTH, 'logout'),
    REFRESH: joinPaths(API_SEGMENTS.AUTH, 'refresh'),
  },
  PASSWORD: {
    FORGOT: joinPaths(API_SEGMENTS.PASSWORD, 'forgot'),
    VERIFY_CODE: joinPaths(API_SEGMENTS.PASSWORD, 'verify-code'),
    RESEND_CODE: joinPaths(API_SEGMENTS.PASSWORD, 'verify-code/resend'),
    RESET: joinPaths(API_SEGMENTS.PASSWORD, 'reset'),
  },
  ME: {
    INDEX: API_SEGMENTS.ME,
    CHANGE_INFO: joinPaths(API_SEGMENTS.ME, 'change-info'),
    EXCLUDED_PRODUCTS: joinPaths(API_SEGMENTS.ME, 'excluded-products'),
    FRIENDS: joinPaths(API_SEGMENTS.ME, 'friends'),
    WATER: {
      INDEX: joinPaths(API_SEGMENTS.ME, API_SEGMENTS.WATER),
      ADD: joinPaths(API_SEGMENTS.ME, API_SEGMENTS.WATER, 'add'),
    },
    HISTORY: {
      PRODUCTS: joinPaths(API_SEGMENTS.ME_HISTORY, 'products'),
      REPLACE_PRODUCT: (id: string | number) =>
        joinPaths(API_SEGMENTS.ME_HISTORY, 'products', String(id), 'replace'),
      SCANS: joinPaths(API_SEGMENTS.ME_HISTORY, 'scans'),
    },
    ANALYTICS: joinPaths(API_SEGMENTS.ME, 'analytics'),
  },
  USERS: {
    SEARCH: joinPaths(API_SEGMENTS.USERS, 'search'),
    PROFILE: (id: string | number) =>
      joinPaths(API_SEGMENTS.USERS, 'profile', String(id)),
    FRIENDSHIP: (id: string | number) =>
      joinPaths(API_SEGMENTS.USERS, 'profile', String(id), 'friendship'),
  },
  PRODUCTS: {
    CATALOG: joinPaths(API_SEGMENTS.PRODUCTS, 'catalog'),
    DETAILS: (id: string | number) =>
      joinPaths(API_SEGMENTS.PRODUCTS, 'details', String(id)),
  },
  SCAN: {
    INDEX: API_SEGMENTS.SCAN,
    RECOGNIZE: joinPaths(API_SEGMENTS.SCAN, 'recognize'),
  },
} as const;
