import { faker } from '@faker-js/faker';
import type { MessageResponse } from '../../types';

export const createMockMessage = (message?: string): MessageResponse => ({
  message: message || faker.lorem.sentence(),
});
