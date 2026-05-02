import { faker } from '@faker-js/faker';
import { createMockProduct } from '@/entities/product/mock/utils';
import type { HistoryProduct } from '../types';

export const createMockHistoryProduct = (
  overrides?: Partial<HistoryProduct>
): HistoryProduct => ({
  ...createMockProduct(),
  value: faker.number.int({ min: 1, max: 1000 }),
  consumedAt: faker.date.recent().toISOString(),
  historyId: faker.string.uuid(),
  ...overrides,
});
