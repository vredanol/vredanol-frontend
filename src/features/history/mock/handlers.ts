import { faker } from '@faker-js/faker';
import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import { createMockMessage } from '@/shared/lib/utils';
import type { MessageResponse } from '@/shared/types';
import type {
  GetProductsHistoryResponse,
  GetScansHistoryResponse,
} from '../api';
import {
  createMockHistoryProduct,
  createMockHistoryProductScan,
} from './utils';

export const productsHistoryMockHandlers = [
  createMockRoute<GetProductsHistoryResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.HISTORY.PRODUCTS,
    dataFactory: () =>
      Array.from({ length: faker.number.int({ min: 0, max: 8 }) }, () =>
        createMockHistoryProduct()
      ),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.ME.HISTORY.PRODUCTS,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.ME.HISTORY.REPLACE_PRODUCT(':id'),
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'delete',
    endpoint: API_ENDPOINTS.ME.HISTORY.PRODUCTS,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),
  createMockRoute<GetScansHistoryResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.HISTORY.SCANS,
    dataFactory: () =>
      Array.from({ length: faker.number.int({ min: 0, max: 8 }) }, () =>
        createMockHistoryProductScan()
      ),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'delete',
    endpoint: API_ENDPOINTS.ME.HISTORY.SCANS,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),
];
