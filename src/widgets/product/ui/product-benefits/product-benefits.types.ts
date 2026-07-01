import type { DetailedProduct } from '@/entities/product';

export type ProductBenefitsProps = React.HTMLAttributes<HTMLDivElement> &
  Partial<Pick<DetailedProduct, 'benefits'>>;
