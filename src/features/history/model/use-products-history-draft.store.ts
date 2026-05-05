import { create } from 'zustand';
import type { HistoryProduct } from '../types';

type HistoryDraftItem = Pick<HistoryProduct, 'value' | 'consumedAt' | 'scanId'>;

export type HistoryDraftState = Record<string, HistoryDraftItem>;

interface ProductsHistoryDraftStore {
  draft: HistoryDraftState;
  updateDraftItem: (productId: number, item: Partial<HistoryDraftItem>) => void;
  clearDraft: () => void;
}

export const useProductsHistoryDraftStore = create<ProductsHistoryDraftStore>(
  (set) => ({
    draft: {},
    updateDraftItem: (productId, item) =>
      set((state) => {
        if (item.value !== 0) {
          return {
            draft: {
              ...state.draft,
              [productId]: { ...state.draft[productId], ...item },
            },
          };
        } else {
          const { [productId]: _removed, ...rest } = state.draft;
          return { draft: rest };
        }
      }),
    clearDraft: () => set({ draft: {} }),
  })
);
