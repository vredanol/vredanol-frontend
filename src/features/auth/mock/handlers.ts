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
} from '../api';

export const authMockHandlers = [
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
    dataFactory: () => createMockMessage('Logged out'),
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
    dataFactory: () => createMockMessage('Password reset email sent'),
    forceError: false,
  }),

  createMockRoute<PasswordResendVerifyCodeResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.RESEND_CODE,
    dataFactory: () => createMockMessage('Code resent'),
    forceError: false,
  }),

  createMockRoute<PasswordVerifyCodeResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.VERIFY_CODE,
    dataFactory: () => createMockMessage('Code verified'),
    forceError: false,
  }),

  createMockRoute<ResetPasswordResponse>({
    method: 'post',
    endpoint: API_ENDPOINTS.PASSWORD.RESET,
    dataFactory: () => createMockMessage('Password reset success'),
    forceError: false,
  }),
];
