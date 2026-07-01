import { groupByDate } from '@/shared/lib/utils';
import type { AnyHistoryProduct } from '../types';

export const useActiveHistoryGroup = <T extends AnyHistoryProduct>(
  activeDateKey: string | undefined,
  history: T[] | undefined,
  datePropKey: keyof T & string
) => {
  const groups = history
    ? groupByDate(history, (item) => item[datePropKey] as string)
    : undefined;

  const activeGroup = groups?.find((g) => g.date === activeDateKey);

  return { groups, activeGroup };
};
