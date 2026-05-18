import type { ProductsHistoryListProps } from './products-history-list.types';
import { cn } from '@/shared/lib/utils';
import { NoData } from '@/shared/ui';
import {
  ProductsHistoryGroup,
  SkeletonProductsGroup,
} from '../products-history-group';
import type { AnyHistoryProduct } from '../../types';

export const ProductsHistoryList = <T extends AnyHistoryProduct>({
  groups,
  renderItem,
  renderGroupActions,
  className,
  ...props
}: ProductsHistoryListProps<T>) => {
  if (groups && groups.length === 0) {
    return (
      <NoData
        description="Пустая история – как чистый блокнот. Давайте запишем сюда что-нибудь вкусное и полезное."
        showIcon={false}
        className="mb-20"
      />
    );
  }

  return (
    <div className={cn('flex flex-col gap-5', className)} {...props}>
      {groups
        ? groups.map((group) => (
            <ProductsHistoryGroup<T>
              key={group.date}
              group={group}
              renderItem={renderItem}
              renderGroupActions={renderGroupActions}
            />
          ))
        : Array.from({ length: 10 }).map((_, index) => (
            <SkeletonProductsGroup key={index} />
          ))}
    </div>
  );
};
