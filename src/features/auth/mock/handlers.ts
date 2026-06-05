import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import { createMockMessage } from '@/shared/lib/utils/mock';
import { createMockUser } from '@/entities/user';
import type {
  LoginResponse,
  RegisterResponse,
  LogoutResponse,
  RefreshResponse,
  ForgotPasswordResponse,
  PasswordResendVerifyCodeResponse,
  PasswordVerifyCodeResponse,
  ResetPasswordResponse,
  OauthLoginResponse,
} from '../api';

export const authMockHandlers = [
  createMockRoute<OauthLoginResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.OAUTH_LOGIN,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),

  createMockRoute<LoginResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.LOGIN,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),

  createMockRoute<RegisterResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.REGISTER,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),

  createMockRoute<LogoutResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.LOGOUT,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),

  createMockRoute<RefreshResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.AUTH.REFRESH,
    dataFactory: () => createMockUser(),
    forceError: false,
  }),

  createMockRoute<ForgotPasswordResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.FORGOT,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),

  createMockRoute<PasswordResendVerifyCodeResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.RESEND_CODE,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),

  createMockRoute<PasswordVerifyCodeResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.VERIFY_CODE,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),

  createMockRoute<ResetPasswordResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.RESET,
    dataFactory: () => createMockMessage(),
    forceError: false,
  }),
];
