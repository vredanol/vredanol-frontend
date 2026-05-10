import type { GetWaterResponse } from '../api/water';

export const createMockWater = (): GetWaterResponse => ({
  value: Math.floor(Math.random() * 3000),
});
