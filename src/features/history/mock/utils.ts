import { faker } from '@faker-js/faker';
import { createMockProduct } from '@/entities/product/mock/utils';
import type { HistoryProduct, ScanHistoryProduct } from '../types';

export const createMockHistoryProduct = (
  overrides?: Partial<HistoryProduct>
): HistoryProduct => ({
  ...createMockProduct(),
  value: faker.number.int({ min: 1, max: 1000 }),
  consumedAt: faker.date.recent().toISOString(),
  historyId: faker.string.uuid(),
  ...overrides,
});

export const createMockScanHistoryProduct = (
  overrides?: Partial<ScanHistoryProduct>
): ScanHistoryProduct => ({
  ...createMockProduct(),
  scanId: faker.string.uuid(),
  value: faker.number.int({ min: 1, max: 1000 }),
  scannedAt: faker.date.recent().toISOString(),
  isAdded: faker.datatype.boolean(),
  isRemoved: faker.datatype.boolean(),
  addedAt: faker.datatype.boolean()
    ? faker.date.recent().toISOString()
    : undefined,
  ...overrides,
});
