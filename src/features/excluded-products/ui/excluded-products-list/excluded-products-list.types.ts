import type { Product } from '@/entities/product';
import type { ExcludedProduct } from '../../types';

export type ExcludedProductsListProps = {
  products?: Product[];
  selectedItems?: { id: string; reason: number }[];
  isLoading?: boolean;
  onAdd?: (product: ExcludedProduct) => void;
  onDelete?: (product: Product) => void;
  className?: string;
  emptyMessage?: string;
};
