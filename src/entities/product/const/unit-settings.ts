import type { ProductUnit } from '../types';

export const PRODUCT_UNIT_SETTINGS: Record<
  ProductUnit,
  {
    LABEL: string;
    NUTRITION_LABEL: string;
    COUNTER_STEP: number;
    COUNTER_MAX: number;
    COUNTER_MIN: number;
  }
> = {
  gram: {
    LABEL: 'г',
    NUTRITION_LABEL: 'на 100 г',
    COUNTER_STEP: 100,
    COUNTER_MAX: 10000,
    COUNTER_MIN: 0,
  },

  ml: {
    LABEL: 'мл',
    NUTRITION_LABEL: 'на 100 мл',
    COUNTER_STEP: 100,
    COUNTER_MAX: 10000,
    COUNTER_MIN: 0,
  },

  quantity: {
    LABEL: 'шт',
    NUTRITION_LABEL: 'в 1 шт',
    COUNTER_STEP: 1,
    COUNTER_MAX: 100,
    COUNTER_MIN: 0,
  },
} as const;
