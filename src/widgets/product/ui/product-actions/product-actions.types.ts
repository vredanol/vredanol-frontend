import type { DetailedProduct, Product } from '@/entities/product';

export type ProductActionsProps = React.HTMLAttributes<HTMLDivElement> & {
  product: Product & Pick<DetailedProduct, 'isExcluded'>;
};
