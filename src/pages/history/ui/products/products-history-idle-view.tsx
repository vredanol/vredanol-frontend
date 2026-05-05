import { useNavigate } from '@tanstack/react-router';
import {
  HistoryProductCard,
  ProductsHistoryList,
  useProductsHistoryQuery,
  useDeleteProductsHistoryMutation,
  HistoryTabItems,
  useFilteredHistoryGroups,
  type HistoryProduct,
} from '@/features/history';
import {
  ActionsPopover,
  BackButton,
  GeneralLayout,
  SearchInput,
} from '@/shared/ui';
import { type GroupedByDate } from '@/shared/lib/utils';
import { toast } from '@/shared/ui/kit';
import { NavBar } from '@/widgets/nav-bar';

export const ProductsHistoryIdleView = () => {
  const navigate = useNavigate({ from: '/history' });
  const { data: productsHistory } = useProductsHistoryQuery();

  const { groups, setSearchValue } = useFilteredHistoryGroups(
    productsHistory,
    'consumedAt'
  );

  const startReplaceProduct = (product: HistoryProduct) => {
    navigate({
      search: (prev) => ({
        ...prev,
        action: 'replace',
        targetId: product.historyId,
      }),
    });
  };

  const startDeleteGroupProducts = (group: GroupedByDate<HistoryProduct>) => {
    navigate({
      search: (prev) => ({
        ...prev,
        action: 'delete',
        date: group.date,
      }),
    });
  };

  const startAddProducts = (groupDate: string) => {
    navigate({
      search: (prev) => ({
        ...prev,
        action: 'add',
        date: groupDate,
      }),
    });
  };

  const { mutateAsync: deleteMutateAsync } = useDeleteProductsHistoryMutation();

  const deleteProduct = async (id: number) => {
    try {
      await deleteMutateAsync([id]);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при удалении продукта'
      );
    }
  };

  const productActions = [
    { title: 'Заменить продукт', cb: startReplaceProduct },
    {
      title: 'Удалить продукт',
      cb: (product: HistoryProduct) => deleteProduct(product.historyId),
    },
  ];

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

  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title">История</h1>
          <BackButton />
          <SearchInput
            onChange={(event) => setSearchValue(event.target.value)}
          />
          <HistoryTabItems />
        </>
      }
      footer={<NavBar />}>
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
    </GeneralLayout>
  );
};
