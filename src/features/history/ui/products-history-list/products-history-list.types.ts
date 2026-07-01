import type { ReactNode } from 'react';
import type { GroupedByDate } from '@/shared/lib/utils';
import type { AnyHistoryProduct } from '../../types';

export type ProductsHistoryListProps<
  T extends AnyHistoryProduct = AnyHistoryProduct,
> = React.HTMLAttributes<HTMLDivElement> & {
  groups?: GroupedByDate<T>[];
  renderItem: (product: T) => ReactNode;
  renderGroupActions?: (group: GroupedByDate<T>) => ReactNode;
};
