import type { ProductScan } from '@/entities/product';

export type HistoryProductScan = ProductScan & {
  value: number;
  addedAt?: string;
};
