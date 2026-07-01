import { cn } from '@/shared/lib/utils';
import type { ProductsHistoryDraftProps } from './products-history-draft.types';
import { useState } from 'react';
import { useProductsCatalogQuery } from '@/entities/product';
import { List, SearchInput } from '@/shared/ui';
import { useDebounce } from '@/shared/hooks';
import { Skeleton } from '@/shared/ui/kit';
import { HistoryProductCard } from '../history-product-card';

export const ProductsHistoryDraft = ({
  className,
  children,
  date,
  updateDraftItem,
  ...props
}: ProductsHistoryDraftProps) => {
  const [searchValue, setSearchValue] = useState<string>('');

  const debouncedSearchValue = useDebounce(searchValue, 500);

  const { data: catalog, isFetching } = useProductsCatalogQuery({
    name: debouncedSearchValue,
  });

  return (
    <div {...props} className={cn('flex flex-col gap-5', className)}>
      <SearchInput
        onChange={(event) => setSearchValue(event.target.value)}
        loading={isFetching}
      />
      {children}
      <List
        items={catalog}
        renderItem={(product) => (
          <HistoryProductCard
            product={{
              ...product,
              historyId: product.id,
              consumedAt: date,
              value: 0,
            }}
            editable
            onEdit={(data) => updateDraftItem(product.id, data)}
          />
        )}
        renderSkeleton={() => <Skeleton className="h-20 rounded-full" />}
        emptyProps={{
          description: 'Ничего не найдено',
        }}
      />
    </div>
  );
};
