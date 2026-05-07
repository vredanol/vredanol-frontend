import type { GetWaterResponse } from '../api';

export const createMockWater = (): GetWaterResponse => ({
  value: Math.floor(Math.random() * 3000),
});
