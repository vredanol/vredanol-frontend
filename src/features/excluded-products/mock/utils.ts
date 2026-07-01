import { faker } from '@faker-js/faker';
import type { ExcludedProduct } from '../types';
import { createMockProduct, PRODUCT_EXCLUDE_REASONS } from '@/entities/product';

export const createMockExcludedProduct = (
  overrides?: Partial<ExcludedProduct>
): ExcludedProduct => ({
  ...createMockProduct(),
  reason: faker.number.int({ min: 0, max: PRODUCT_EXCLUDE_REASONS.length - 1 }),
  ...overrides,
});
