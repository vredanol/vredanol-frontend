import type { Product } from '@/entities/product';

export type HistoryProduct = Product & {
  historyId: string;
  value: number;
  consumedAt: string;
};
