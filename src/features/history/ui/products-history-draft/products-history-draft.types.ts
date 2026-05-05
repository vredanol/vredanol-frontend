import type { HistoryDraftState } from '../../hooks';

export type ProductsHistoryDraftProps = React.HTMLAttributes<HTMLDivElement> & {
  updateDraftItem: (
    productId: string,
    item: Partial<HistoryDraftState[keyof HistoryDraftState]>
  ) => void;
  date: string;
};
