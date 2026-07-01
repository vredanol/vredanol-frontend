import { toast } from '@/shared/ui/kit';
import { useAddProductsHistoryMutation } from '../api';
import { useProductsHistoryDraftStore } from '../model';

type UseHistoryDraftSubmitOptions = {
  onBack: () => void;
};

export const useHistoryDraftSubmit = ({
  onBack,
}: UseHistoryDraftSubmitOptions) => {
  const { draft, clearDraft, updateDraftItem } = useProductsHistoryDraftStore();

  const mapDraft = () =>
    Object.entries(draft).map(([productId, product]) => ({
      productId: Number(productId),
      ...product,
    }));
  const { mutateAsync: addMutateAsync, isPending: isAddPending } =
    useAddProductsHistoryMutation();

  const confirmAdd = async () => {
    const mappedDraft = mapDraft();

    if (mappedDraft.length === 0) {
      toast.error('Выберите продукты, которые хотите добавить');
      return;
    }

    try {
      await addMutateAsync(mappedDraft);
      toast.success('Продукты были успешно добавлены!');
      onBack();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при добавлении'
      );
    }
  };

  return { confirmAdd, isAddPending, clearDraft, updateDraftItem, mapDraft };
};
