import { getRouteApi, useRouter } from '@tanstack/react-router';
import {
  HistoryProductCard,
  ProductsHistoryDraft,
  useProductsHistoryQuery,
  useReplaceProductsHistoryMutation,
  useHistoryDraftSubmit,
} from '@/features/history';
import { BackButton, GeneralLayout } from '@/shared/ui';
import { Button, toast } from '@/shared/ui/kit';
import { NavBar } from '@/widgets/nav-bar';

const routeApi = getRouteApi('/_protected/history/');

export const ProductsHistoryReplaceView = () => {
  const { targetId } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const { data: productsHistory } = useProductsHistoryQuery({
    from: '',
    to: '',
  });
  const router = useRouter();

  const onBack = () => {
    clearDraft();
    router.history.back();
  };

  const { mapDraft, clearDraft, updateDraftItem } = useHistoryDraftSubmit({
    onBack,
  });

  const { mutateAsync: replaceMutateAsync, isPending: isReplacePending } =
    useReplaceProductsHistoryMutation();

  const replaceTarget = productsHistory?.find((p) => p.historyId === targetId);

  const confirmReplaceProduct = async () => {
    if (!replaceTarget) return;

    const mappedDraft = mapDraft();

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
      onBack();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Ошибка при замене');
    }
  };

  if (!replaceTarget) {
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
        </>
      }
      footer={
        <div className="flex flex-col gap-5">
          <Button onClick={confirmReplaceProduct} loading={isReplacePending}>
            Заменить
          </Button>
          <NavBar />
        </div>
      }>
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
          updateDraftItem={updateDraftItem}
          date={replaceTarget.consumedAt}
        />
      </div>
    </GeneralLayout>
  );
};
