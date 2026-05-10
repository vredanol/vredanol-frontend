import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import type { MessageResponse } from '@/shared/types';
import type { GetWaterResponse } from '../api/water';
import { createMockWater } from './utils';

export const waterMockHandlers = [
  createMockRoute<GetWaterResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.WATER.INDEX,
    dataFactory: () => createMockWater(),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.ME.WATER.ADD,
    dataFactory: () => ({ message: 'ok' }),
    forceError: false,
  }),
];
