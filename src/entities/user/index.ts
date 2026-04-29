export type {
  User,
  UserAchievement,
  FriendStatus,
  UserForList,
  OtherUser,
  FriendshipAction,
} from './types';

export { useUserStore, achievementSchema, userSchema } from './model';

export {
  useMeQuery,
  useMeChangeInfoQuery,
  meChangeInfoSchema,
  useSearchUsersQuery,
  useUserProfileQuery,
  useFriendsQuery,
  useFriendshipMutation,
  USER_QUERY_KEYS,
  type MeResponse,
  type MeChangeInfoRequest,
  type MeChangeInfoResponse,
  type SearchUsersParams,
  type SearchUsersResponse,
  type GetUserProfileResponse,
  type FriendshipRequest,
  type FriendshipResponse,
  type GetFriendsResponse,
} from './api';

export { createMockUser, userMockHandlers } from './mock';

export { UserCard, UsersList } from './ui';
