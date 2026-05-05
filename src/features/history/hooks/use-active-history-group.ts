import { groupByDate } from '@/shared/lib/utils';
import type { AnyHistoryProduct } from '../types';

export const useActiveHistoryGroup = <T extends AnyHistoryProduct>(
  date: string | undefined,
  history: T[] | undefined,
  dateKey: keyof T & string
) => {
  const groups = history
    ? groupByDate(history, (item) => item[dateKey] as string)
    : undefined;

  const activeGroup = groups?.find((g) => g.date === date);

  return { groups, activeGroup };
};
