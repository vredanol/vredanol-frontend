import { Skeleton } from '@/shared/ui/kit';
import type { ProductsHistoryGroupProps } from './products-history-group.types';
import { filterProducts } from '@/entities/product';
import { NoData } from '@/shared/ui';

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

export const ProductsHistoryGroup = ({
  group,
  subtitle,
  filters,
  renderItem,
  renderGroupActions,
  ...props
}: ProductsHistoryGroupProps) => {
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

  if (filteredItems.length === 0) {
    return <NoData description="Ничего не найдено." showIcon={false} />;
  }

  return (
    <section {...props}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold">{formattedDate}</h3>
        {renderGroupActions?.(group)}
      </div>
      {subtitle}
      <ul className="mt-4 flex flex-col gap-5">
        {filteredItems.map((product) => (
          <li key={product.historyId}>{renderItem(product)}</li>
        ))}
      </ul>
    </section>
  );
};
