import type { ExcludedProductsListProps } from './excluded-products-list.types';
import { NoData } from '@/shared/ui';
import { ExcludeProductCard } from '@/entities/product';
import { Skeleton } from '@/shared/ui/kit';
import { cn } from '@/shared/lib/utils';

const Skeletons = Array.from({ length: 4 }).map((_, index) => (
  <Skeleton key={index} className="h-16 w-full rounded-full" />
));

export const ExcludedProductsList = ({
  products,
  selectedItems = [],
  isLoading,
  onAdd,
  onDelete,
  className,
  emptyMessage,
}: ExcludedProductsListProps) => {
  if (products && products.length === 0) {
    return <NoData description={emptyMessage} />;
  }

  return (
    <ul className={cn('flex flex-col gap-5', className)}>
      {products && !isLoading
        ? products.map((product) => {
            const isSelected = selectedItems.some(
              ({ id }) => id === product.id
            );

            return (
              <li key={product.id}>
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
              </li>
            );
          })
        : Skeletons}
    </ul>
  );
};
