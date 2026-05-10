import { authMockHandlers } from '@/features/auth';
import { userMockHandlers } from '@/entities/user';
import { productMockHandlers } from '@/entities/product';
import { excludedProductsMockHandlers } from '@/features/excluded-products';
import { productsHistoryMockHandlers } from '@/features/history';
import { waterMockHandlers } from '@/features/health';

export const mockHandlers = [
  ...authMockHandlers,
  ...userMockHandlers,
  ...productMockHandlers,
  ...excludedProductsMockHandlers,
  ...productsHistoryMockHandlers,
  ...waterMockHandlers,
];
