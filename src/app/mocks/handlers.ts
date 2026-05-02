import { authMockHandlers } from '@/features/auth';
import { userMockHandlers } from '@/entities/user';
import { productMockHandlers } from '@/entities/product';
import { excludedProductsMockHandlers } from '@/features/excluded-products';
import { productsHistoryMockHandlers } from '@/features/products-history';

export const mockHandlers = [
  ...authMockHandlers,
  ...userMockHandlers,
  ...productMockHandlers,
  ...excludedProductsMockHandlers,
  ...productsHistoryMockHandlers,
];
