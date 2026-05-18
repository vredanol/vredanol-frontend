import {
  ExcludedProductsList,
  useDeleteExcludedProductMutation,
  useExcludedProductsQuery,
} from '@/features/excluded-products';
import { GeneralLayout, SearchInput } from '@/shared/ui';
import { Button, toast } from '@/shared/ui/kit';
import { Link, useRouter } from '@tanstack/react-router';
import { X } from 'lucide-react';
import { useState } from 'react';

export const ExcludedProducts = () => {
  const router = useRouter();
  const { data: excludedProducts, isLoading: isLoadingExcludedProducts } =
    useExcludedProductsQuery();
  const { mutateAsync: mutateAsyncDelete } = useDeleteExcludedProductMutation();

  const [searchValue, setSearchValue] = useState<string>('');

  const onDelete = async (id: number) => {
    try {
      await mutateAsyncDelete({ id });
    } catch {
      toast.error('Ошибка удаления продукта');
    }
  };

  const excludedProductsCount = excludedProducts?.length;

  const filteredProducts = excludedProducts?.filter((product) =>
    product.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <GeneralLayout
      header={
        <>
          <div className="title flex justify-between text-left text-3xl">
            <h1 className="">
              Исключенные
              <br />
              продукты
              {excludedProducts && ` · ${excludedProductsCount}`}
            </h1>
            <Button
              onClick={() => router.history.back()}
              variant="ghost"
              size="icon"
              className="text-muted">
              <X className="size-6" />
            </Button>
          </div>
          <SearchInput
            onChange={(event) => setSearchValue(event.target.value)}
            value={searchValue}
            className="mb-5"
          />
        </>
      }
      footer={
        <div className="flex flex-col gap-4">
          <Button asChild variant="black">
            <Link to="/profile/excluded-products/add">Добавить продукты</Link>
          </Button>
        </div>
      }>
      <ExcludedProductsList
        products={filteredProducts}
        excludedItems={excludedProducts}
        isLoading={isLoadingExcludedProducts}
        onDelete={(product) => onDelete(product.id)}
        emptyMessage="У вас пока нет исключенных продуктов"
      />
    </GeneralLayout>
  );
};
