import type { Product } from '@/entities/product';

export type HistoryProduct = Product & {
  historyId: number;
  value: number;
  consumedAt: string;
  hazardRate: number;
  scanId?: number;
};
