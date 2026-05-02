import type { ReactNode } from 'react';
import type { GroupedByDate } from '@/shared/lib/utils';
import type { HistoryProduct } from '../../types';

export type ProductsHistoryListProps = React.HTMLAttributes<HTMLDivElement> & {
  groups?: GroupedByDate<HistoryProduct>[];
  renderItem: (product: HistoryProduct) => ReactNode;
  renderGroupActions?: (group: GroupedByDate<HistoryProduct>) => ReactNode;
};
