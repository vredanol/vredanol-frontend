import { useState } from 'react';
import { getRouteApi, useRouter } from '@tanstack/react-router';
import {
  HistoryProductCard,
  ProductsHistoryGroup,
  useProductsHistoryDraftStore,
  useScansHistoryQuery,
  useActiveHistoryGroup,
  useHistoryDraftSubmit,
  HistoryGroupBackButton,
} from '@/features/history';
import { BackButton, GeneralLayout, SearchInput } from '@/shared/ui';
import { Button } from '@/shared/ui/kit';
import { NavBar } from '@/widgets/nav-bar';
import { Tableware } from '@/shared/assets/svg';
import { updateDateWithTime } from '@/shared/lib/utils';

const routeApi = getRouteApi('/_protected/history/');

export const ScansHistoryAddView = () => {
  const { date } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const { data: scansHistory } = useScansHistoryQuery({
    from: '',
    to: '',
  });
  const { updateDraftItem } = useProductsHistoryDraftStore();
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');

  const onBack = () => {
    setSearchValue('');
    clearDraft();
    router.history.back();
  };

  const { confirmAdd, isAddPending, clearDraft } = useHistoryDraftSubmit({
    onBack,
  });

  const { activeGroup } = useActiveHistoryGroup(
    date,
    scansHistory,
    'scannedAt'
  );

  const cardDefaultDate = date
    ? updateDateWithTime(date, new Date()).toISOString()
    : new Date().toISOString();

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
          <Button onClick={confirmAdd} loading={isAddPending}>
            <Tableware className="size-6" />
            Добавить
          </Button>
          <NavBar />
        </div>
      }>
      <ProductsHistoryGroup
        key={date}
        group={activeGroup}
        subtitle={
          <p className="text-primary font-medium">
            Выберите то, что нужно добавить в&nbsp;рацион
          </p>
        }
        filters={{ name: searchValue }}
        renderItem={(product) => (
          <HistoryProductCard
            product={{
              ...product,
              consumedAt: cardDefaultDate,
              value: 0,
            }}
            editable
            onEdit={(data) =>
              updateDraftItem(product.id, { ...data, scanId: product.scanId })
            }
          />
        )}
        renderGroupActions={() => (
          <HistoryGroupBackButton
            onClick={onBack}
            ariaLabel="Отменить добавление"
          />
        )}
      />
    </GeneralLayout>
  );
};
