import { authMockHandlers } from '@/features/auth';
import { userMockHandlers } from '@/entities/user';
import { productMockHandlers } from '@/entities/product';
import { excludedProductsMockHandlers } from '@/features/excluded-products';
import { productsHistoryMockHandlers } from '@/features/history';
import { waterMockHandlers } from '@/features/health';
import { analyticsMockHandlers } from '@/features/analytics';
import { scanMockHandlers } from '@/features/scan';

export const mockHandlers = [
  ...authMockHandlers,
  ...userMockHandlers,
  ...productMockHandlers,
  ...excludedProductsMockHandlers,
  ...productsHistoryMockHandlers,
  ...waterMockHandlers,
  ...analyticsMockHandlers,
  ...scanMockHandlers,
];
