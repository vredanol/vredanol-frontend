import { faker } from '@faker-js/faker';
import { createMockProduct } from '@/entities/product/mock/utils';
import type { HistoryProduct, HistoryProductScan } from '../types';

export const createMockHistoryProduct = (
  overrides?: Partial<HistoryProduct>
): HistoryProduct => ({
  ...createMockProduct(),
  value: faker.number.int({ min: 1, max: 1000 }),
  consumedAt: faker.date.recent().toISOString(),
  historyId: faker.number.int(),
  hazardRate: faker.number.float({ min: 0, max: 1 }),
  ...overrides,
});

export const createMockHistoryProductScan = (
  overrides?: Partial<HistoryProductScan>
): HistoryProductScan => ({
  ...createMockProduct(),
  scanId: faker.number.int(),
  value: faker.number.int({ min: 1, max: 1000 }),
  scannedAt: faker.date.recent().toISOString(),
  isExcluded: faker.datatype.boolean(),
  addedAt: faker.datatype.boolean()
    ? faker.date.recent().toISOString()
    : undefined,
  ...overrides,
});
