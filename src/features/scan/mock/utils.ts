import { createMockProduct } from '@/entities/product';
import type { ProductScanResult } from '@/entities/scan';
import { faker } from '@faker-js/faker';

export const createMockHistoryProductScanResult = (
  overrides?: Partial<ProductScanResult>
): ProductScanResult => ({
  ...createMockProduct(),
  scanId: faker.number.int(),
  scannedAt: faker.date.recent().toISOString(),
  isExcluded: faker.datatype.boolean(),
  description: faker.lorem.paragraph(),
  ...overrides,
});
