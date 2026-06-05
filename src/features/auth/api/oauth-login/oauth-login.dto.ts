import type { User } from '@/entities/user';
import type { OauthCode } from '../../types';

export type OauthLoginRequest = OauthCode;
export type OauthLoginResponse = User;
