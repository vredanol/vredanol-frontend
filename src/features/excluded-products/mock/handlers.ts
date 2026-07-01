import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import { createMockMessage } from '@/shared/lib/utils';
import type { MessageResponse } from '@/shared/types';
import type { GetExcludedProductsResponse } from '../api';
import { createMockExcludedProduct } from './utils';

import { faker } from '@faker-js/faker';

export const excludedProductsMockHandlers = [
  createMockRoute<GetExcludedProductsResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
    dataFactory: () =>
      Array.from({ length: faker.number.int({ min: 0, max: 8 }) }, () =>
        createMockExcludedProduct()
      ),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),
  createMockRoute<MessageResponse>({
    method: 'delete',
    endpoint: API_ENDPOINTS.ME.EXCLUDED_PRODUCTS,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),
];
