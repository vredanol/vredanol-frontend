import type { MessageResponse } from '@/shared/types';

// request null
export type GetWaterResponse = {
  value: number;
};

export type AddWaterRequest = {
  payload: number;
};

export type AddWaterResponse = MessageResponse;
