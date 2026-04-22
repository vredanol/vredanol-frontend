import { authMockHandlers } from '@/features/auth';
import { userMockHandlers } from '@/entities/user';
import { productMockHandlers } from '@/entities/product';

export const mockHandlers = [
  ...authMockHandlers,
  ...userMockHandlers,
  ...productMockHandlers,
];
