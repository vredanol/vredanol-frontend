import type {
  FriendshipAction,
  OtherUser,
  UserForList,
  FriendStatus,
} from '../../types';

// GET /users/search
export type SearchUsersParams = {
  name: string;
};
export type SearchUsersResponse = UserForList[];

// GET /users/profile/:id
export type GetUserProfileResponse = OtherUser;

// POST /users/profile/:id/friendship
export type FriendshipRequest = {
  action: FriendshipAction;
};
export type FriendshipResponse = {
  newFriendStatus: FriendStatus;
};
