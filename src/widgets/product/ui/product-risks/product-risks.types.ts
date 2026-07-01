import type { DetailedProduct } from '@/entities/product';

export type ProductRisksProps = React.HTMLAttributes<HTMLDivElement> &
  Partial<Pick<DetailedProduct, 'risks'>>;
