import { useState } from 'react';
import { InputLabel, List } from '@/shared/ui';
import { Skeleton, Button } from '@/shared/ui/kit';
import { ProductCard, useProductsCatalogQuery } from '@/entities/product';
import { useDebounce } from '@/shared/hooks';
import type { ManualProductSearchProps } from './manual-product-search.props';

export const ManualProductSearch = ({
  onProductSelect,
  onPickPhoto,
  disabled,
}: ManualProductSearchProps) => {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { data: catalog } = useProductsCatalogQuery(
    {
      name: debouncedSearch,
    },
    { disabled: !debouncedSearch }
  );

  return (
    <div className="card mt-8 rounded-b-[30px]! p-5!">
      <h2 className="mt-2 text-center text-xl font-semibold">
        Узнать о продукте
      </h2>
      <InputLabel
        bgCn="bg-background!"
        label="Ввести вручную"
        placeholder="Введите название или штрихкод"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        disabled={disabled}
      />
      {search && (
        <List
          items={catalog}
          renderItem={(product) => (
            <ProductCard
              product={product}
              onFollow={({ id }) => onProductSelect(id.toString())}
            />
          )}
          renderSkeleton={() => <Skeleton className="h-16 rounded-full" />}
          emptyProps={{
            description: 'Ничего не найдено',
          }}
        />
      )}
      <Button
        variant="black"
        onClick={onPickPhoto}
        className="w-full"
        disabled={disabled}>
        Распознать по фото
      </Button>
    </div>
  );
};
