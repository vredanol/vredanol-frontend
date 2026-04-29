import { faker } from '@faker-js/faker';
import type { FriendStatus, User, UserForList } from '../types';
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
  gender: faker.number.int({ min: 0, max: 1 }),
  activityLevel: faker.number.int({ min: 0, max: 3 }),
  achievements: Array.from(
    { length: faker.number.int({ min: 0, max: 3 }) },
    () => ({
      id: faker.number.int({ min: 0, max: 1 }),
      receiveDate: faker.date.recent().toISOString(),
    })
  ),
  ...overrides,
});

export const createMockFriendStatus = (): FriendStatus =>
  faker.helpers.arrayElement([
    'none',
    'request-sent',
    'request-received',
    'friend',
  ]);

export const createMockUserForList = (
  overrides?: Partial<UserForList>
): UserForList => {
  const user = createMockUser();
  return {
    id: user.id,
    nickname: user.nickname,
    avatar: user.avatar,
    birthdate: user.birthdate,
    friendStatus: createMockFriendStatus(),
    ...overrides,
  };
};
