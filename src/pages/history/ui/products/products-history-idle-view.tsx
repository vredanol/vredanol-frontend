import {
  HistoryProductCard,
  ProductsHistoryList,
  useProductsHistoryQuery,
  HistoryTabItems,
  useFilteredHistoryGroups,
  useProductsHistoryActions,
} from '@/features/history';
import {
  ActionsPopover,
  BackButton,
  GeneralLayout,
  SearchInput,
} from '@/shared/ui';
import { NavBar } from '@/widgets/nav-bar';

export const ProductsHistoryIdleView = () => {
  const { data: productsHistory } = useProductsHistoryQuery({
    from: '',
    to: '',
  });
  console.log(
    'productsHistory',
    productsHistory?.map((item) => ({
      consumedAt: item.consumedAt,
      name: item.name,
    }))
  );

  const { groups, setSearchValue } = useFilteredHistoryGroups(
    productsHistory,
    'consumedAt'
  );

  const { productActions, groupActions } = useProductsHistoryActions();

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
