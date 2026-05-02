import type { ReactNode } from 'react';
import type { GroupedByDate } from '@/shared/lib/utils';
import type { HistoryProduct } from '../../types';
import type { ProductFilters } from '@/entities/product';

export type ProductsHistoryGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  group: GroupedByDate<HistoryProduct>;
  renderItem: (product: HistoryProduct) => ReactNode;
  renderGroupActions?: (group: GroupedByDate<HistoryProduct>) => ReactNode;
  subtitle?: ReactNode;
  filters?: ProductFilters;
};
