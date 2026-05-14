import { Skeleton } from '@/shared/ui/kit';
import type { ProductsHistoryGroupProps } from './products-history-group.types';
import type { AnyHistoryProduct } from '../../types';
import { filterProducts } from '@/entities/product';
import { NoData } from '@/shared/ui';
import { cn } from '@/shared/lib/utils';

export const SkeletonProductsGroup = () => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <Skeleton className="h-7 w-30" />
        <Skeleton className="size-5 rounded-full" />
      </div>
      <ul>
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="mt-4 h-20 w-full rounded-full" />
        ))}
      </ul>
    </div>
  );
};

export const ProductsHistoryGroup = <T extends AnyHistoryProduct>({
  group,
  subtitle,
  filters,
  renderItem,
  renderGroupActions,
  title,
  titleCn,
  ...props
}: ProductsHistoryGroupProps<T>) => {
  const { date, items } = group;
  const formattedDate = Intl.DateTimeFormat('ru', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));

  let filteredItems = items;

  if (filters) {
    filteredItems = filterProducts(items, filters);
  }

  return (
    <section {...props}>
      <div className="flex items-center justify-between gap-4">
        <h3 className={cn('text-xl font-semibold', titleCn)}>
          {title || formattedDate}
        </h3>
        {renderGroupActions?.(group)}
      </div>
      {subtitle}
      {filteredItems.length !== 0 ? (
        <ul className="mt-4 flex flex-col gap-5">
          {filteredItems.map((product) => {
            const id =
              'historyId' in product ? product.historyId : product.scanId;
            return <li key={id}>{renderItem(product)}</li>;
          })}
        </ul>
      ) : (
        <NoData description="В этот день вы еще ничего не ели" />
      )}
    </section>
  );
};
