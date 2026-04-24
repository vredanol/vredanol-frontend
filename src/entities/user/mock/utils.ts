import { faker } from '@faker-js/faker';
import type { User } from '../types';
import { DISEASES } from '@/shared/const';

export const createMockUser = (overrides?: Partial<User>): User => ({
  id: faker.number.int({ min: 100000, max: 999999 }),
  nickname: faker.internet.username(),
  email: faker.internet.email(),
  birthdate: faker.date.birthdate().toISOString(),
  diseases: Array.from(
    { length: faker.number.int({ min: 0, max: 5 - 1 }) },
    () => faker.number.int({ min: 0, max: DISEASES.length - 1 })
  ),
  avatar: faker.number.int({ min: 0, max: 11 }),
  height: faker.number.int({ min: 150, max: 200 }),
  weight: faker.number.int({ min: 50, max: 120 }),
  caloriesNorm: faker.number.int({ min: 1500, max: 3500 }),
  gender: faker.helpers.arrayElement(['male', 'female']),
  activityLevel: faker.number.int({ min: 1, max: 5 }),
  achievements: Array.from(
    { length: faker.number.int({ min: 0, max: 3 }) },
    () => ({
      id: faker.number.int({ min: 0, max: 1 }),
      recieveDate: faker.date.recent().toISOString(),
    })
  ),
  ...overrides,
});
