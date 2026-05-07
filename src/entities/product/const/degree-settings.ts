import type { ProductUnit } from '../types';

export const PRODUCT_UNIT_SETTINGS: Record<
  ProductUnit,
  {
    LABEL: string;
    COUNTER_STEP: number;
    COUNTER_MAX: number;
    COUNTER_MIN: number;
  }
> = {
  gram: {
    LABEL: 'г',
    COUNTER_STEP: 100,
    COUNTER_MAX: 10000,
    COUNTER_MIN: 0,
  },

  ml: {
    LABEL: 'мл',
    COUNTER_STEP: 100,
    COUNTER_MAX: 10000,
    COUNTER_MIN: 0,
  },

  quantity: {
    LABEL: 'шт',
    COUNTER_STEP: 1,
    COUNTER_MAX: 100,
    COUNTER_MIN: 0,
  },
} as const;
