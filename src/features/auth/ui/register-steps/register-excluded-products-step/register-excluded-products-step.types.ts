import type { Product } from '@/entities/product';

export type RegisterExcludedProductsStepProps =
  React.HTMLAttributes<HTMLDivElement> & {
    products?: Product[];
    isLoading?: boolean;
  };
