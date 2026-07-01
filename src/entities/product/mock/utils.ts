import { faker } from '@faker-js/faker';
import type { Product, DetailedProduct } from '../types';

export const createMockProduct = (overrides?: Partial<Product>): Product => ({
  id: faker.number.int(),
  name: faker.commerce.productName(),
  category: faker.commerce.department(),
  image: faker.image.url(),
  unit: faker.helpers.arrayElement(['quantity', 'gram', 'ml']),
  calories: faker.number.int({ min: 1, max: 1000 }),
  hazardRate: faker.number.float({ min: 0, max: 1 }),
  proteins: faker.number.float({ min: 1, max: 100 }),
  fats: faker.number.float({ min: 1, max: 100 }),
  carbohydrates: faker.number.float({ min: 1, max: 100 }),
  ...overrides,
});

export const createMockDetailedProduct = (
  overrides?: Partial<DetailedProduct>
): DetailedProduct => ({
  ...createMockProduct(),
  isExcluded: faker.datatype.boolean(),

  vitamins: Array.from({ length: 5 }, () => ({
    name: faker.string.alpha({ length: 2 }),
    value: faker.number.float({ min: 0, max: 1 }),
  })),
  description: faker.lorem.paragraph(),
  ingridients: Array.from({ length: 5 }, () => faker.lorem.word()),
  benefits: Array.from({ length: 5 }, () => ({
    title: faker.lorem.word(),
    description: faker.lorem.paragraph(),
  })),
  risks: Array.from({ length: 5 }, () => faker.lorem.word()),
  ...overrides,
});
