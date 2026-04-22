import { faker } from '@faker-js/faker';
import type { Product } from '../types';

export const createMockProduct = (overrides?: Partial<Product>): Product => ({
  id: faker.string.uuid(),
  name: faker.commerce.productName(),
  category: faker.commerce.department(),
  image: faker.image.url(),
  ...overrides,
});
