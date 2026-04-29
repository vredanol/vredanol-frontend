import type { z } from 'zod';
import type { achievementSchema, userSchema } from '../model';
import type { FriendStatus } from './friends';

export type UserAchievement = z.infer<typeof achievementSchema>;

export type User = z.infer<typeof userSchema>;

export type UserForList = Pick<
  User,
  'id' | 'avatar' | 'nickname' | 'birthdate'
> & {
  friendStatus: FriendStatus;
};

export type OtherUser = Pick<
  User,
  | 'id'
  | 'nickname'
  | 'avatar'
  | 'birthdate'
  | 'diseases'
  | 'height'
  | 'weight'
  | 'gender'
  | 'activityLevel'
  | 'achievements'
> & { friendStatus: FriendStatus };
