export {
  useMeQuery,
  useMeChangeInfoQuery,
  meChangeInfoSchema,
  useFriendsQuery,
  type MeResponse,
  type MeChangeInfoRequest,
  type MeChangeInfoResponse,
  type GetFriendsResponse,
} from './me';

export {
  useSearchUsersQuery,
  useUserProfileQuery,
  useFriendshipMutation,
  type SearchUsersParams,
  type SearchUsersResponse,
  type GetUserProfileResponse,
  type FriendshipRequest,
  type FriendshipResponse,
} from './users';

export { USER_QUERY_KEYS } from './const';
