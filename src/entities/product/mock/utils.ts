import { faker } from '@faker-js/faker';
import type { Product } from '../types';

export const createMockProduct = (overrides?: Partial<Product>): Product => ({
  id: faker.string.uuid(),
  name: faker.commerce.productName(),
  category: faker.commerce.department(),
  image: faker.image.url(),
  degree: faker.helpers.arrayElement(['quantity', 'gram', 'ml']),
  calories: faker.number.int({ min: 1, max: 9999 }),
  ...overrides,
});
