import { getRouteApi, useRouter } from '@tanstack/react-router';
import {
  ProductsHistoryDraft,
  useHistoryDraftSubmit,
} from '@/features/history';
import { BackButton, GeneralLayout } from '@/shared/ui';
import { Button } from '@/shared/ui/kit';
import { NavBar } from '@/widgets/nav-bar';
import { Tableware } from '@/shared/assets/svg';
import { updateDateWithTime } from '@/shared/lib/utils';

const routeApi = getRouteApi('/_protected/history/');

export const ProductsHistoryAddView = () => {
  const { date } = routeApi.useSearch();
  const router = useRouter();

  const onBack = () => {
    clearDraft();
    router.history.back();
  };

  const { confirmAdd, isAddPending, clearDraft, updateDraftItem } =
    useHistoryDraftSubmit({
      onBack,
    });

  const cardDefaultDate = date
    ? updateDateWithTime(date, new Date()).toISOString()
    : new Date().toISOString();

  const displayDate = Intl.DateTimeFormat('ru', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date ? new Date(date) : new Date());

  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title mb-4">История</h1>
          <BackButton onClick={onBack} />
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
      <div>
        <p className="text-muted font-semibold">{displayDate}</p>
        <h2 className="text-xl font-semibold">Добавление продуктов</h2>
        <p className="text-primary mt-1.5 font-medium">
          Вы можете ввести, штрихкод, состав или&nbsp;название добавляемого
          продукта
        </p>

        <ProductsHistoryDraft
          className="mt-5"
          updateDraftItem={updateDraftItem}
          date={cardDefaultDate}>
          <p className="text-primary font-medium">
            Выберите то, что нужно добавить
          </p>
        </ProductsHistoryDraft>
      </div>
    </GeneralLayout>
  );
};
