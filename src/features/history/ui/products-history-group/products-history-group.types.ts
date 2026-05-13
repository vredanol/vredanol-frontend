import type { ReactNode } from 'react';
import type { GroupedByDate } from '@/shared/lib/utils';
import type { AnyHistoryProduct } from '../../types';
import type { ProductFilters } from '@/entities/product';

export type ProductsHistoryGroupProps<
  T extends AnyHistoryProduct = AnyHistoryProduct,
> = React.HTMLAttributes<HTMLDivElement> & {
  group: GroupedByDate<T>;
  renderItem: (product: T) => ReactNode;
  renderGroupActions?: (group: GroupedByDate<T>) => ReactNode;
  subtitle?: ReactNode;
  filters?: ProductFilters;
  title?: string;
  titleCn?: string;
};
