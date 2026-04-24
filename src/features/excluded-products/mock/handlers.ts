import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import type { MessageResponse } from '@/shared/types';
import type { GetExcludedProductsResponse } from '../api';
import { createMockExcludedProduct } from './utils';

export const excludedProductsMockHandlers = [
  createMockRoute<GetExcludedProductsResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
    dataFactory: () =>
      Array.from({ length: 10 }, () => createMockExcludedProduct()),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
    dataFactory: () => ({ message: 'ok' }),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'delete',
    endpoint: API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
    dataFactory: () => ({ message: 'ok' }),
    forceError: false,
  }),
];
