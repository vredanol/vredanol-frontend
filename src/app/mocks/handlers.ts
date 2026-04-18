import { authMockHandlers } from '@/features/auth';
import { userMockHandlers } from '@/entities/user';

export const mockHandlers = [...authMockHandlers, ...userMockHandlers];
