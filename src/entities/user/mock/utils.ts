import { faker } from '@faker-js/faker';
import type { User } from '../types';

export const createMockUser = (overrides?: Partial<User>): User => ({
  id: faker.number.int({ min: 100000, max: 999999 }),
  nickname: faker.internet.username(),
  email: faker.internet.email(),
  birthdate: faker.date.birthdate().toISOString(),
  diseases: Array.from(
    { length: faker.number.int({ min: 0, max: 3 }) },
    (_, index) => index
  ),
  excludedProducts: Array.from(
    { length: faker.number.int({ min: 0, max: 3 }) },
    (_, index) => ({ id: faker.string.uuid(), reason: index })
  ),
  height: faker.number.int({ min: 150, max: 200 }),
  weight: faker.number.int({ min: 50, max: 120 }),
  caloriesNorm: faker.number.int({ min: 1500, max: 3500 }),
  gender: faker.helpers.arrayElement(['male', 'female']),
  activityLevel: faker.number.int({ min: 1, max: 5 }),
  achievements: Array.from(
    { length: faker.number.int({ min: 0, max: 5 }) },
    () => faker.number.int({ min: 1, max: 100 })
  ),
  ...overrides,
});
