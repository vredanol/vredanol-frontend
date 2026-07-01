import type { ComponentProps } from 'react';
import type { NoData } from '../no-data';

export type ListProps<T> = React.HTMLAttributes<HTMLUListElement> & {
  items?: T[];
  renderItem: (item: T) => React.ReactNode;
  emptyProps?: ComponentProps<typeof NoData>;
  skeletonCount?: number;
  keyExtractor?: (item: T) => string | number;
  isLoading?: boolean;
  renderSkeleton: (index: number) => React.ReactNode;
  liClassName?: string;
};
