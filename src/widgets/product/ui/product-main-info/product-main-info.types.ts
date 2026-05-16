import type { DetailedProduct } from '@/entities/product';

export type ProductMainInfoProps = React.HTMLAttributes<HTMLDivElement> &
  Partial<Pick<DetailedProduct, 'name' | 'calories' | 'unit' | 'isExcluded'>>;
