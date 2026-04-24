import type { Product } from '@/entities/product';

export type ExcludedProduct = Product & {
  reason: number;
};
