import type { UserForList, User } from '../../types';
import type { MessageResponse } from '@/shared/types/api';
import type { z } from 'zod';
import { userSchema } from '../../model';

// me request null
export type MeResponse = User;

export const meChangeInfoSchema = userSchema.pick({
  nickname: true,
  avatar: true,
  birthdate: true,
  diseases: true,
  height: true,
  weight: true,
  gender: true,
  activityLevel: true,
});

export type MeChangeInfoRequest = z.infer<typeof meChangeInfoSchema>;
export type MeChangeInfoResponse = MessageResponse;

// me/friends request null
export type GetFriendsResponse = UserForList[];
