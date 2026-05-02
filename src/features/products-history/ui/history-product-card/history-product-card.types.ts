import type { HistoryProduct } from '../../types';

export type HistoryProductCardProps = React.HTMLAttributes<HTMLDivElement> & {
  product: HistoryProduct;
  noLink?: boolean;

  editable?: boolean;
  onEdit?: ({
    value,
    consumedAt,
  }: {
    value?: number;
    consumedAt?: string;
  }) => void;

  selectable?: boolean;
  selected?: boolean;
  onSelectChange?: (value: boolean) => void;
  actions?: {
    title: string;
    cb: (product: HistoryProduct) => void;
  }[];
};
