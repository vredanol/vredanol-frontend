import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import { createMockMessage } from '@/shared/lib/utils/mock';
import { createMockUser } from '@/entities/user';

export const authMockHandlers = [
  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.LOGIN,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),

  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.REGISTER,
    dataFactory: () => createMockMessage('Registered'),
    forceError: false,
  }),

  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.CONFIRM_EMAIL,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),

  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.LOGOUT,
    dataFactory: () => createMockMessage('Logged out'),
    forceError: false,
  }),

  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.REFRESH,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),

  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.FORGOT,
    dataFactory: () => createMockMessage('Password reset email sent'),
    forceError: false,
  }),

  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.VERIFY_CODE,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),

  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.RESET,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),
];
