import { getRouteApi, useRouter } from '@tanstack/react-router';
import {
  HistoryProductCard,
  ProductsHistoryList,
  useReplaceProductsHistoryMutation,
  useProductsHistoryQuery,
  type HistoryProduct,
  useProductsHistoryDraft,
  useDeleteProductsHistoryMutation,
  useAddProductsHistoryMutation,
} from '@/features/products-history';
import {
  ActionsPopover,
  BackButton,
  GeneralLayout,
  SearchInput,
} from '@/shared/ui';
import { NavBar } from '@/widgets/nav-bar';
import { useState } from 'react';
import { groupByDate, type GroupedByDate } from '@/shared/lib/utils';
import { useGroupSelection } from '@/shared/hooks';
import { Button, toast } from '@/shared/ui/kit';
import {
  ProductsHistoryDraft,
  ProductsHistoryGroup,
} from '@/features/products-history';
import { EllipsisVertical } from 'lucide-react';
import { Tableware } from '@/shared/assets/svg';
import { filterProducts } from '@/entities/product';

const routeApi = getRouteApi('/_protected/history');

export const History = () => {
  const { tab = 'products' } = routeApi.useSearch();
  const router = useRouter();

  const { data: productsHistory } = useProductsHistoryQuery();

  const [searchValue, setSearchValue] = useState<string>('');

  const filteredProductsHistory = productsHistory
    ? filterProducts(productsHistory, {
        name: searchValue,
      })
    : productsHistory;

  const {
    activeGroup,
    selectedIds,
    setActiveGroup,
    selectItem,
    deselectItem,
    clearSelection,
    isSelected,
  } = useGroupSelection<HistoryProduct>();

  const { mutateAsync: replaceMutateAsync, isPending: isReplacePending } =
    useReplaceProductsHistoryMutation();

  const { mutateAsync: deleteMutateAsync, isPending: isDeletePending } =
    useDeleteProductsHistoryMutation();
  const { mutateAsync: addMutateAsync, isPending: isAddPending } =
    useAddProductsHistoryMutation();

  const groups = filteredProductsHistory
    ? groupByDate(filteredProductsHistory, (product) => product.consumedAt)
    : undefined;

  const deleteProduct = async (id: string) => {
    try {
      await deleteMutateAsync([id]);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при удалении продукта'
      );
    }
  };

  const { draft, updateDraftItem, clearDraft } = useProductsHistoryDraft();

  const [replaceTarget, setReplaceTarget] = useState<HistoryProduct | null>(
    null
  );
  const startReplaceProduct = (product: HistoryProduct) => {
    clearDraft();
    setReplaceTarget(product);
  };

  const confirmReplaceProduct = async () => {
    if (!replaceTarget) return;
    const mappedDraft = Object.entries(draft).map(([productId, product]) => ({
      productId,
      ...product,
    }));
    console.log(draft, mappedDraft);

    if (mappedDraft.length === 0) {
      toast.error('Выберите продукты, на которые хотите заменить');
      return;
    }

    try {
      await replaceMutateAsync({
        historyProduct: replaceTarget,
        replaceWith: mappedDraft,
      });

      toast.success('Продукт был успешно заменён!');
      setReplaceTarget(null);
      clearDraft();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Ошибка при замене');
    }
  };

  const productActions = [
    { title: 'Заменить продукт', cb: startReplaceProduct },
    {
      title: 'Удалить продукт',
      cb: (product: HistoryProduct) => deleteProduct(product.historyId),
    },
  ];

  const startDeleteGroupProducts = (group: GroupedByDate<HistoryProduct>) => {
    setActiveGroup(group);
    setSearchValue('');
  };

  const [addingGroupDate, setAddingGroupDate] = useState<string | null>(null);

  const confirmDeleteGroupProducts = async () => {
    if (selectedIds.length === 0) {
      toast.error('Выберите продукты, которые хотите удалить');
      setSearchValue('');
      return;
    }

    try {
      await deleteMutateAsync(selectedIds);
      toast.success('Продукты были успешно удалены из вашей истории!');
      setActiveGroup(null);
      clearSelection();
      setSearchValue('');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при удалении'
      );
    }
  };

  const startAddProducts = (groupDate: string) => {
    clearDraft();
    setAddingGroupDate(groupDate);
  };

  const confirmAddProducts = async () => {
    const mappedDraft = Object.entries(draft).map(([productId, product]) => ({
      productId,
      ...product,
    }));

    if (mappedDraft.length === 0) {
      toast.error('Выберите продукты, которые хотите добавить');
      return;
    }

    try {
      await addMutateAsync(mappedDraft);

      toast.success('Продукты были успешно добавлены!');
      setAddingGroupDate(null);
      clearDraft();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при добавлении'
      );
    }
  };

  const groupActions = [
    {
      title: 'Добавить продукты',
      cb: (group: GroupedByDate<HistoryProduct>) =>
        startAddProducts(group.date),
    },
    {
      title: 'Удалить продукты',
      cb: startDeleteGroupProducts,
    },
  ];

  const isAdding = !!addingGroupDate;

  const isDeleting = !!activeGroup;

  const isReplacing = !!replaceTarget;

  const isHistorySearchHidden = isReplacing || isAdding;

  const onBack = () => {
    if (isReplacing) {
      setReplaceTarget(null);
      clearDraft();
    } else if (isDeleting) {
      setActiveGroup(null);
      clearSelection();
    } else {
      router.history.back();
    }
  };

  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title mb-4">История</h1>
          <BackButton onClick={onBack} /> {/* // TODO: back btn */}
          {!isHistorySearchHidden && (
            <SearchInput
              onChange={(event) => setSearchValue(event.target.value)}
            />
          )}
          {/* TABS */}
        </>
      }
      footer={
        <div className="flex flex-col gap-5">
          {isReplacing && (
            <Button
              onClick={confirmReplaceProduct}
              variant="primary"
              loading={isReplacePending}>
              Заменить
            </Button>
          )}
          {isDeleting && (
            <Button
              onClick={confirmDeleteGroupProducts}
              variant="destructive"
              loading={isDeletePending}>
              Удалить
            </Button>
          )}
          {isAdding && (
            <Button
              onClick={confirmAddProducts}
              variant="primary"
              loading={isAddPending}>
              <Tableware className="size-6" />
              Добавить
            </Button>
          )}
          <NavBar />
        </div>
      }>
      {isDeleting && (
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
              actions={productActions}
              selectable
              selected={isSelected(product.historyId)}
              onSelectChange={(checked) => {
                if (checked) {
                  selectItem(product.historyId);
                } else {
                  deselectItem(product.historyId);
                }
              }}
            />
          )}
          renderGroupActions={() => (
            <Button
              className="text-background bg-primary"
              size="icon-sm"
              variant="white-primary"
              aria-label="Отменить удаление"
              onClick={() => {
                setActiveGroup(null);
                clearSelection();
                setSearchValue('');
              }}>
              <EllipsisVertical />
            </Button>
          )}
        />
      )}

      {!(isReplacing || isAdding || isDeleting) && (
        <ProductsHistoryList
          groups={groups}
          renderItem={(product) => (
            <HistoryProductCard product={product} actions={productActions} />
          )}
          renderGroupActions={(group) => (
            <ActionsPopover
              actions={groupActions.map((action) => ({
                title: action.title,
                cb: () => action.cb(group),
              }))}
              ariaLabel={`Действия с группой ${group.date}`}
              lastDestructive
            />
          )}
        />
      )}

      {isReplacing && (
        <div className="flex flex-col gap-5">
          <h2 className="text-xl font-semibold">Заменить продукт:</h2>
          <HistoryProductCard product={replaceTarget} noLink />
          <div>
            <div className="text-xl font-semibold">на...</div>
            <div className="text-primary mt-1.5 font-medium">
              Вы можете ввести, штрихкод, состав или&nbsp;название заменяемого
              продукта
            </div>
          </div>

          <ProductsHistoryDraft
            draft={draft}
            updateDraftItem={updateDraftItem}
            date={replaceTarget.consumedAt}
          />
        </div>
      )}

      {isAdding && (
        <div>
          <p className="text-muted font-semibold">
            {Intl.DateTimeFormat('ru', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            }).format(new Date(addingGroupDate))}
          </p>
          <h2 className="text-xl font-semibold">Добавление продуктов</h2>
          <p className="text-primary mt-1.5 font-medium">
            Вы можете ввести, штрихкод, состав или&nbsp;название добавляемого
            продукта
          </p>

          <ProductsHistoryDraft
            className="mt-5"
            draft={draft}
            updateDraftItem={updateDraftItem}
            date={addingGroupDate}>
            <p className="text-primary font-medium">
              Выберите то, что нужно добавить
            </p>
          </ProductsHistoryDraft>
        </div>
      )}

      {isReplacing && (
        <div className="flex flex-col gap-5">
          <h2 className="text-xl font-semibold">Заменить продукт:</h2>
          <HistoryProductCard product={replaceTarget} noLink />
          <div>
            <div className="text-xl font-semibold">на...</div>
            <p className="text-primary mt-1.5 font-medium">
              Вы можете ввести, штрихкод, состав или&nbsp;название заменяемого
              продукта
            </p>
          </div>

          <ProductsHistoryDraft
            draft={draft}
            updateDraftItem={updateDraftItem}
            date={replaceTarget.consumedAt}
          />
        </div>
      )}
    </GeneralLayout>
  );
};
