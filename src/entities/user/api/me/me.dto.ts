import type { User } from '../../types';
import type { MessageResponse } from '@/shared/types/api';

// me request null
export type MeResponse = User;

export type ChangeInfoRequest = User;
export type ChangeInfoResponse = MessageResponse;
