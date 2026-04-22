import type { Product } from '../../types';

export type ExcludeProductCardProps = React.HTMLAttributes<HTMLDivElement> & {
  product: Product;
  selected?: boolean;
  onAdd: (reason: number) => void;
  onDelete: () => void;
};
