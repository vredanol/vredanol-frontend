import { API_ENDPOINTS, createMockRoute } from '@/shared/api';
import type { GetAnalyticsResponse } from '../api';
import { faker } from '@faker-js/faker';

export const analyticsMockHandlers = [
  createMockRoute<GetAnalyticsResponse>({
    method: 'get',
    endpoint: API_ENDPOINTS.ME.ANALYTICS,
    dataFactory: () => ({
      vitamins: Array.from(
        { length: faker.number.int({ min: 0, max: 8 }) },
        () => ({
          name: faker.string.alpha({ length: 2 }),
          value: faker.number.float({ min: 0, max: 1 }),
        })
      ),
      summary: Array.from(
        { length: faker.number.int({ min: 0, max: 8 }) },
        () => ({
          title: faker.lorem.words({ min: 1, max: 5 }),
          description: faker.lorem.sentence(),
        })
      ),
    }),
  }),
];
