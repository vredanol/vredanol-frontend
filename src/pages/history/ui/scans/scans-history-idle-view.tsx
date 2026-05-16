import { useNavigate } from '@tanstack/react-router';
import {
  HistoryProductCard,
  ProductsHistoryList,
  useScansHistoryQuery,
  useDeleteScansHistoryMutation,
  HistoryTabItems,
  useFilteredHistoryGroups,
  type HistoryProductScan,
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

export const ScansHistoryIdleView = () => {
  const navigate = useNavigate({ from: '/history/' });
  const { data: scansHistory } = useScansHistoryQuery({
    from: '',
    to: '',
  });

  const { groups, setSearchValue } = useFilteredHistoryGroups(
    scansHistory,
    'scannedAt'
  );

  const startDeleteGroupProducts = (
    group: GroupedByDate<HistoryProductScan>
  ) => {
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

  const { mutateAsync: deleteMutateAsync } = useDeleteScansHistoryMutation();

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
    {
      title: 'Добавить в рацион',
      cb: (product: HistoryProductScan) =>
        startAddProducts(
          new Date(product.scannedAt).toLocaleDateString('en-CA')
        ),
    },
    {
      title: 'Удалить из истории',
      cb: (product: HistoryProductScan) => deleteProduct(product.scanId),
    },
  ];

  const groupActions = [
    {
      title: 'Добавить в рацион',
      cb: (group: GroupedByDate<HistoryProductScan>) =>
        startAddProducts(group.date),
    },
    {
      title: 'Удалить из истории',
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
