import { useProductsCatalogQuery } from '@/entities/product';
import {
  ExcludedProductsList,
  useAddExcludedProductMutation,
  useDeleteExcludedProductMutation,
  useExcludedProductsQuery,
  type ExcludedProduct,
} from '@/features/excluded-products';
import { useDebounce } from '@/shared/hooks';
import { GeneralLayout, SearchInput } from '@/shared/ui';
import { Button, toast } from '@/shared/ui/kit';
import { useRouter } from '@tanstack/react-router';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';

export const AddExcludedProducts = () => {
  const router = useRouter();
  const { data: excludedProducts, isLoading: isExludedProductsLoading } =
    useExcludedProductsQuery();
  const { mutateAsync: mutateAsyncDelete } = useDeleteExcludedProductMutation();
  const { mutateAsync: mutateAsyncAdd } = useAddExcludedProductMutation();

  const [searchValue, setSearchValue] = useState<string>('');

  const debouncedSearchValue = useDebounce(searchValue, 500);

  const {
    isFetching: isCatalogFetching,
    isLoading: isCatalogLoading,
    data: catalogProducts,
  } = useProductsCatalogQuery({
    name: debouncedSearchValue,
  });

  const handleDelete = async (productId: string) => {
    try {
      await mutateAsyncDelete(productId);
    } catch {
      toast.error('Ошибка удаления продукта');
    }
  };

  const handleAdd = async (product: ExcludedProduct) => {
    try {
      await mutateAsyncAdd(product);
    } catch {
      toast.error('Ошибка удаления продукта');
    }
  };

  const isLoading = isExludedProductsLoading || isCatalogLoading;

  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title mb-4 text-left">Исключение продуктов</h1>
          <p className="mb-7 text-xl">Исключите продукты питания</p>
          <SearchInput
            onChange={(event) => setSearchValue(event.target.value)}
            value={searchValue}
            filtersSlot={
              isCatalogFetching && <Loader2 className="size-6 animate-spin" />
            }
          />
        </>
      }
      footer={
        <div className="flex flex-col gap-4">
          <Button variant="black" onClick={() => router.history.back()}>
            Вернуться обратно
          </Button>
        </div>
      }>
      <ExcludedProductsList
        products={catalogProducts}
        selectedItems={excludedProducts}
        isLoading={isLoading}
        onDelete={({ id }) => handleDelete(id)}
        onAdd={(product) => handleAdd(product)}
      />
    </GeneralLayout>
  );
};
