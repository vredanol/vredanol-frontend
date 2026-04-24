import { authMockHandlers } from '@/features/auth';
import { userMockHandlers } from '@/entities/user';
import { productMockHandlers } from '@/entities/product';
import { excludedProductsMockHandlers } from '@/features/excluded-products';

export const mockHandlers = [
  ...authMockHandlers,
  ...userMockHandlers,
  ...productMockHandlers,
  ...excludedProductsMockHandlers,
];
