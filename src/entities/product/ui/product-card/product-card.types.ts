import type { Product } from '../../types';

export type ProductCardProps = React.HTMLAttributes<HTMLDivElement> & {
  product: Product;
  toScanResult?: boolean;
  onFollow?: (product: Product) => void;
};
