import { useState } from 'react';
import { getRouteApi, useRouter } from '@tanstack/react-router';
import {
  HistoryProductCard,
  ProductsHistoryGroup,
  useDeleteProductsHistoryMutation,
  useHistorySelectionStore,
  useProductsHistoryQuery,
  useActiveHistoryGroup,
  HistoryGroupBackButton,
} from '@/features/history';
import { BackButton, GeneralLayout, SearchInput } from '@/shared/ui';
import { Button, toast } from '@/shared/ui/kit';
import { NavBar } from '@/widgets/nav-bar';

const routeApi = getRouteApi('/_protected/history/');

export const ProductsHistoryDeleteView = () => {
  const { date } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const { data: productsHistory } = useProductsHistoryQuery({
    from: '',
    to: '',
  });
  const [searchValue, setSearchValue] = useState('');
  const router = useRouter();

  const { selectedIds, toggleItem, clearSelection } =
    useHistorySelectionStore();

  const { mutateAsync: deleteMutateAsync, isPending: isDeletePending } =
    useDeleteProductsHistoryMutation({ isOptimistic: false });

  const { activeGroup } = useActiveHistoryGroup(
    date,
    productsHistory,
    'consumedAt'
  );

  const onBack = () => {
    clearSelection();
    setSearchValue('');
    router.history.back();
  };

  const confirmDeleteGroupProducts = async () => {
    if (selectedIds.length === 0) {
      toast.error('Выберите продукты, которые хотите удалить');
      return;
    }

    try {
      await deleteMutateAsync(selectedIds);
      toast.success('Продукт(ы) были успешно удалены из вашей истории!');
      onBack();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при удалении'
      );
    }
  };

  if (!activeGroup) {
    navigate({
      search: (prev) => ({
        tab: prev.tab,
      }),
    });
    return null;
  }

  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title mb-4">История</h1>
          <BackButton onClick={onBack} />
          <SearchInput
            onChange={(event) => setSearchValue(event.target.value)}
            className="mb-5"
          />
        </>
      }
      footer={
        <div className="flex flex-col gap-5">
          <Button
            variant="destructive"
            onClick={confirmDeleteGroupProducts}
            loading={isDeletePending}>
            Удалить
          </Button>
          <NavBar />
        </div>
      }>
      <ProductsHistoryGroup
        key={activeGroup.date}
        group={activeGroup}
        subtitle={
          <p className="text-accent-destructive font-medium">
            Выберите то, что нужно удалить
          </p>
        }
        filters={{ name: searchValue }}
        renderItem={(product) => (
          <HistoryProductCard
            product={product}
            selectable
            selected={selectedIds.includes(product.historyId)}
            onSelectChange={() => toggleItem(product.historyId)}
          />
        )}
        renderGroupActions={() => (
          <HistoryGroupBackButton
            onClick={onBack}
            ariaLabel="Отменить удаление"
          />
        )}
      />
    </GeneralLayout>
  );
};
