import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import type { MessageResponse } from '@/shared/types';
import type { GetProductsHistoryResponse } from '../api';
import { createMockHistoryProduct } from './utils';

export const productsHistoryMockHandlers = [
  createMockRoute<GetProductsHistoryResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.HISTORY.PRODUCTS,
    dataFactory: () =>
      Array.from({ length: 5 }, () => createMockHistoryProduct()),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.ME.HISTORY.PRODUCTS,
    dataFactory: () => ({ message: 'Products history added successfully' }),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.ME.HISTORY.REPLACE_PRODUCT(':id'),
    dataFactory: () => ({ message: 'Product history replaced successfully' }),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'delete',
    endpoint: API_ENDPOINTS.ME.HISTORY.PRODUCTS,
    dataFactory: () => ({ message: 'Products history deleted successfully' }),
    forceError: false,
  }),
];
