import type { DetailedProduct } from '@/entities/product';

export type ProductStatsProps = React.HTMLAttributes<HTMLDivElement> &
  Partial<
    Pick<
      DetailedProduct,
      'unit' | 'hazardRate' | 'fats' | 'proteins' | 'carbohydrates'
    >
  >;
