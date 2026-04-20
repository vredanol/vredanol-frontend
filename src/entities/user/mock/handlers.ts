import { createMockMessage } from '@/shared/lib/utils';
import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import { createMockUser } from './utils';

export const userMockHandlers = [
  createMockRoute({
    method: 'get',
    endpoint: API_ENDPOINTS.USER.ME,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),
  createMockRoute({
    method: 'post',
    endpoint: API_ENDPOINTS.USER.CHANGE_INFO,
    dataFactory: () => createMockMessage('User info changed successfully'),
    forceError: false,
  }),
];
