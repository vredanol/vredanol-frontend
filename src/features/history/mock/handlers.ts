import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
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
  createMockRoute<GetScansHistoryResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.HISTORY.SCANS,
    dataFactory: () =>
      Array.from({ length: 5 }, () => createMockHistoryProductScan()),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'delete',
    endpoint: API_ENDPOINTS.ME.HISTORY.SCANS,
    dataFactory: () => ({ message: 'Scans history deleted successfully' }),
    forceError: false,
  }),
];
