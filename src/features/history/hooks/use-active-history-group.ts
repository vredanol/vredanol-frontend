import { groupByDate } from '@/shared/lib/utils';
import type { AnyHistoryProduct } from '../types';

export const useActiveHistoryGroup = <T extends AnyHistoryProduct>(
  dateKey: string | undefined,
  history: T[] | undefined,
  datePropKey: keyof T & string
) => {
  const groups = history
    ? groupByDate(history, (item) => item[datePropKey] as string)
    : undefined;

  const activeGroup = groups?.find((g) => g.date === dateKey);

  return { groups, activeGroup };
};
