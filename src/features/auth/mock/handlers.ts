import { http, HttpResponse } from 'msw';
import { delay } from '@/shared/lib/utils';
import { API_ENDPOINTS } from '@/shared/api';
import { createMockMessage } from '@/shared/lib/utils/mock';
import { createMockUser } from '@/entities/user';

export const authMockHandlers = [
  http.post(API_ENDPOINTS.AUTH.LOGIN, async () => {
    await delay(1000);
    return HttpResponse.json(createMockUser());
  }),

  http.post(API_ENDPOINTS.AUTH.REGISTER, async () => {
    await delay(1000);
    return HttpResponse.json(createMockMessage('Registered'));
  }),

  http.post(API_ENDPOINTS.AUTH.CONFIRM_EMAIL, async () => {
    await delay(1000);
    return HttpResponse.json(createMockUser());
  }),

  http.post(API_ENDPOINTS.AUTH.LOGOUT, async () => {
    await delay(1000);
    return HttpResponse.json(createMockMessage('Logged out'));
  }),

  http.post(API_ENDPOINTS.AUTH.REFRESH, async () => {
    await delay(1000);
    return HttpResponse.json(createMockUser());
  }),

  http.post(API_ENDPOINTS.PASSWORD.FORGOT, async () => {
    await delay(1000);
    return HttpResponse.json(createMockMessage('Password reset email sent'));
  }),

  http.post(API_ENDPOINTS.PASSWORD.VERIFY_CODE, async () => {
    await delay(1000);
    return HttpResponse.json(createMockUser());
  }),

  http.post(API_ENDPOINTS.PASSWORD.RESET, async () => {
    await delay(1000);
    return HttpResponse.json(createMockUser());
  }),
];
