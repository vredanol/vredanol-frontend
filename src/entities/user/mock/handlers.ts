import { http, HttpResponse } from 'msw';
import { delay, createMockMessage } from '@/shared/lib/utils';
import { API_ENDPOINTS } from '@/shared/api';
import { createMockUser } from './utils';

export const userMockHandlers = [
  http.get(API_ENDPOINTS.USER.ME, async () => {
    await delay(1000);
    return HttpResponse.json(createMockUser());
  }),
  http.post(API_ENDPOINTS.USER.CHANGE_INFO, async () => {
    await delay(1000);
    return HttpResponse.json(
      createMockMessage('User info changed successfully')
    );
  }),
];
