import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import { createMockProduct } from './utils';
import type { GetProductsCatalogResponse } from '../api';

export const productMockHandlers = [
  createMockRoute<GetProductsCatalogResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.PRODUCTS.CATALOG,
    dataFactory: () => Array.from({ length: 10 }, () => createMockProduct()),
    forceError: false,
  }),
];
