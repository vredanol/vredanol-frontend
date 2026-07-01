import { useNavigate } from '@tanstack/react-router';
import type { HistoryProduct } from '../types';
import type { GroupedByDate } from '@/shared/lib/utils';
import { useDeleteProductsHistoryMutation } from '../api';
import { toast } from '@/shared/ui/kit';

export const useProductsHistoryActions = () => {
  const navigate = useNavigate();
  const { mutateAsync: deleteMutateAsync } = useDeleteProductsHistoryMutation();

  const startReplaceProduct = (product: HistoryProduct) => {
    navigate({
      to: '/history',
      search: (prev: any) => ({
        ...prev,
        action: 'replace',
        targetId: product.historyId,
      }),
    });
  };

  const startDeleteGroupProducts = (group: GroupedByDate<HistoryProduct>) => {
    if (group.items.length === 0) {
      toast.error('История пуста');
      return;
    }

    navigate({
      to: '/history',
      search: (prev: any) => ({
        ...prev,
        action: 'delete',
        date: group.date,
      }),
    });
  };

  const startAddProducts = (groupDate: string) => {
    navigate({
      to: '/history',
      search: (prev: any) => ({
        ...prev,
        action: 'add',
        date: groupDate,
      }),
    });
  };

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

  return {
    startReplaceProduct,
    startDeleteGroupProducts,
    startAddProducts,
    deleteProduct,
    productActions,
    groupActions,
  };
};
