import { useState } from 'react';
import { groupByDate } from '@/shared/lib/utils';
import { filterProducts } from '@/entities/product';
import type { AnyHistoryProduct } from '../types';

export const useFilteredHistoryGroups = <T extends AnyHistoryProduct>(
  history: T[] | undefined,
  dateKey: keyof T & string
) => {
  const [searchValue, setSearchValue] = useState('');

  const filtered = history
    ? filterProducts(history, { name: searchValue })
    : history;

  const groups = filtered
    ? groupByDate(filtered, (item) => item[dateKey] as string)
    : undefined;

  return { groups, searchValue, setSearchValue };
};
