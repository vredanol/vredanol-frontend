import { useState } from 'react';
import type { HistoryProduct } from '../types';

type HistoryDraftItem = Pick<HistoryProduct, 'value' | 'consumedAt'>;

export type HistoryDraftState = Record<string, HistoryDraftItem>;

export const useProductsHistoryDraft = () => {
  const [draft, setDraft] = useState<HistoryDraftState>({});

  const updateDraftItem = (
    productId: string,
    item: Partial<HistoryDraftItem>
  ) => {
    if (item.value !== 0) {
      setDraft((prev) => ({
        ...prev,
        [productId]: { ...prev[productId], ...item },
      }));
    } else {
      setDraft((prev) => {
        const { [productId]: _removed, ...rest } = prev;
        return rest;
      });
    }
  };

  const clearDraft = () => setDraft({});

  return {
    draft,
    updateDraftItem,
    clearDraft,
  };
};
