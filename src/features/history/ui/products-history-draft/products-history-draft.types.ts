import type { HistoryDraftState } from '../../model';

export type ProductsHistoryDraftProps = React.HTMLAttributes<HTMLDivElement> & {
  updateDraftItem: (
    productId: number,
    item: Partial<HistoryDraftState[keyof HistoryDraftState]>
  ) => void;
  date: string;
};
