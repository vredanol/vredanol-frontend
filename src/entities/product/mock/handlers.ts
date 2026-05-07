import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import { createMockDetailedProduct, createMockProduct } from './utils';
import type {
  GetProductsCatalogResponse,
  GetProductsDetailsResponse,
} from '../api';

export const productMockHandlers = [
  createMockRoute<GetProductsCatalogResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.PRODUCTS.CATALOG,
    dataFactory: () => Array.from({ length: 10 }, () => createMockProduct()),
    forceError: false,
  }),
  createMockRoute<GetProductsDetailsResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.PRODUCTS.DETAILS(':id'),
    dataFactory: () => createMockDetailedProduct(),
    forceError: false,
  }),
];
