import { createMockMessage } from '@/shared/lib/utils';
import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import { createMockUser } from './utils';
import type { MeResponse, ChangeInfoResponse } from '../api';

export const userMockHandlers = [
  createMockRoute<MeResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.INDEX,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),
  createMockRoute<ChangeInfoResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.ME.CHANGE_INFO,
    dataFactory: () => createMockMessage('User info changed successfully'),
    forceError: false,
  }),
];
