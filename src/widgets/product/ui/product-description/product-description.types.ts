import type { DetailedProduct } from '@/entities/product';

export type ProductDescriptionProps = React.HTMLAttributes<HTMLDivElement> &
  Partial<Pick<DetailedProduct, 'description'>>;
