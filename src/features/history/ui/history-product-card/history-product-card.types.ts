import type { AnyHistoryProduct } from '../../types';

export type HistoryProductCardProps<
  T extends AnyHistoryProduct = AnyHistoryProduct,
> = Omit<React.HTMLAttributes<HTMLDivElement>, 'onClick'> & {
  product: T;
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
    cb: (product: T) => void;
  }[];
};
