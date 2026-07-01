import type { ExcludedProductsListProps } from './excluded-products-list.types';
import { List } from '@/shared/ui';
import { ExcludeProductCard } from '@/entities/product';
import { Skeleton } from '@/shared/ui/kit';

export const ExcludedProductsList = ({
  products,
  excludedItems = [],
  isLoading,
  onAdd,
  onDelete,
  className,
  emptyMessage,
}: ExcludedProductsListProps) => {
  return (
    <List
      className={className}
      items={products}
      isLoading={isLoading}
      emptyProps={{ description: emptyMessage }}
      skeletonCount={4}
      renderSkeleton={() => <Skeleton className={'h-16 w-full rounded-full'} />}
      renderItem={(product) => {
        const isSelected = excludedItems.some(({ id }) => id === product.id);

        return (
          <ExcludeProductCard
            product={product}
            selected={isSelected}
            onAdd={(excludedProduct) => {
              if (!isSelected) onAdd?.(excludedProduct);
            }}
            onDelete={() => {
              if (isSelected) onDelete?.(product);
            }}
          />
        );
      }}
    />
  );
};
