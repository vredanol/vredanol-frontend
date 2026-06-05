import { faker } from '@faker-js/faker';
import { createMockMessage } from '@/shared/lib/utils';
import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import {
  createMockFriendStatus,
  createMockUser,
  createMockUserForList,
} from './utils';
import type {
  MeResponse,
  MeChangeInfoResponse,
  SearchUsersResponse,
  GetUserProfileResponse,
  GetFriendsResponse,
  FriendshipResponse,
} from '../api';

export const userMockHandlers = [
  createMockRoute<MeResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.INDEX,
    dataFactory: () => createMockUser(),
    forceError: true, // true to check auth
  }),
  createMockRoute<MeChangeInfoResponse>({
    method: 'patch',
    endpoint: API_ENDPOINTS.ME.CHANGE_INFO,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),
  createMockRoute<SearchUsersResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.USERS.SEARCH,
    dataFactory: () =>
      Array.from({ length: faker.number.int({ min: 0, max: 8 }) }, () =>
        createMockUserForList()
      ),
    forceError: false,
  }),
  createMockRoute<GetUserProfileResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.USERS.PROFILE(':id'),
    dataFactory: () => {
      const user = createMockUser();
      return {
        id: user.id,
        nickname: user.nickname,
        avatar: user.avatar,
        birthdate: user.birthdate,
        diseases: user.diseases,
        height: user.height,
        weight: user.weight,
        gender: user.gender,
        activityLevel: user.activityLevel,
        achievements: user.achievements,
        friendStatus: createMockFriendStatus(),
      };
    },
    forceError: false,
  }),
  createMockRoute<GetFriendsResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.FRIENDS,
    dataFactory: () =>
      Array.from({ length: faker.number.int({ min: 0, max: 8 }) }, () =>
        createMockUserForList()
      ),
    forceError: false,
  }),
  createMockRoute<FriendshipResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.USERS.FRIENDSHIP(':id'),
    dataFactory: () => ({ newFriendStatus: createMockFriendStatus() }),
    forceError: false,
  }),
];
