import type { ExcludedProduct } from '@/features/excluded-products';
import type { Product } from '../../types';

export type ExcludeProductCardProps = React.HTMLAttributes<HTMLDivElement> & {
  product: Product;
  selected?: boolean;
  onAdd: (product: ExcludedProduct) => void;
  onDelete: (product: Product) => void;
};
