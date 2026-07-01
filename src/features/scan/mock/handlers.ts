import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import type { ProductScanResult } from '@/entities/scan';
import { createMockHistoryProductScanResult } from './utils';

export const scanMockHandlers = [
  createMockRoute<ProductScanResult>({
    endpoint: API_ENDPOINTS.SCAN.INDEX,
    method: 'post',
    dataFactory: createMockHistoryProductScanResult,
  }),
  createMockRoute<ProductScanResult[]>({
    endpoint: API_ENDPOINTS.SCAN.RECOGNIZE,
    method: 'post',
    dataFactory: () =>
      Array.from({ length: 3 }, () => createMockHistoryProductScanResult()),
  }),
];
