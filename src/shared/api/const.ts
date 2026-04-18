import { SITE_URL } from '../const';
import { joinPaths } from '../lib/utils';

const API_PREFIX = 'api';
const API_VERSION = 'v1';

export const API_ROOT_PATH = joinPaths(API_PREFIX, API_VERSION);

export const API_URL = joinPaths(SITE_URL, API_ROOT_PATH);

const API_SEGMENTS = {
  AUTH: 'auth',
  PASSWORD: 'auth/password',
  USER: 'user',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: joinPaths(API_SEGMENTS.AUTH, 'login'),
    REGISTER: joinPaths(API_SEGMENTS.AUTH, 'register'),
    CONFIRM_EMAIL: joinPaths(API_SEGMENTS.AUTH, 'confirm-email'),
    LOGOUT: joinPaths(API_SEGMENTS.AUTH, 'logout'),
    REFRESH: joinPaths(API_SEGMENTS.AUTH, 'refresh'),
  },
  PASSWORD: {
    FORGOT: joinPaths(API_SEGMENTS.PASSWORD, 'forgot'),
    VERIFY_CODE: joinPaths(API_SEGMENTS.PASSWORD, 'verify-code'),
    RESET: joinPaths(API_SEGMENTS.PASSWORD, 'reset'),
  },
  USER: {
    ME: joinPaths(API_SEGMENTS.USER, 'me'),
    CHANGE_INFO: joinPaths(API_SEGMENTS.USER, 'change-info'),
  },
} as const;
