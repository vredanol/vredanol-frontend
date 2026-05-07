import type { Product } from '@/entities/product';

export type ExcludeProductDialogProps = React.HTMLAttributes<HTMLDivElement> & {
  product: Product;
};
