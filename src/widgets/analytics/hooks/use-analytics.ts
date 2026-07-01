import { useAnalyticsQuery } from '@/features/analytics';
import {
  getDateBoundaries,
  calculateNutritionSum,
  calculateAverageHazardRate,
  calculateAverageCalories,
} from '../lib';
import {
  useActiveHistoryGroup,
  useProductsHistoryQuery,
  type HistoryProduct,
} from '@/features/history';
import { groupByDate, type GroupedByDate } from '@/shared/lib/utils';
import { getRouteApi } from '@tanstack/react-router';
import { eachDayOfInterval, format } from 'date-fns';
import { useEffect } from 'react';

const routeApi = getRouteApi('/_protected/analytics/');

export const useAnalytics = () => {
  const navigate = routeApi.useNavigate();
  const { tab, weekDayDateKey, customFromKey, customToKey } =
    routeApi.useSearch();

  const { start, end } = getDateBoundaries({
    tab,
    weekDayDateKey,
    customFromKey,
    customToKey,
  });

  const { data: analyticsDetails } = useAnalyticsQuery({
    from: start || '',
    to: end || '',
  });
  const { data: productsHistory } = useProductsHistoryQuery({
    from: '',
    to: '',
  });

  useEffect(() => {
    if (tab === 'custom' && !customFromKey && !customToKey) {
      navigate({});
    }
  }, [tab, customFromKey, customToKey, navigate]);

  const getCurrentHistory = (history?: HistoryProduct[]) => {
    if (!history) return history;

    const startTime = start ? new Date(start).getTime() : null;
    const endTime = end ? new Date(end).getTime() : null;

    return history.filter((product) => {
      const consumedAtTime = new Date(product.consumedAt).getTime();
      if (startTime && consumedAtTime < startTime) return false;
      if (endTime && consumedAtTime > endTime) return false;
      return true;
    });
  };

  const currentHistory = getCurrentHistory(productsHistory);

  const currentGroups = currentHistory
    ? groupByDate(currentHistory, (item) => item.consumedAt)
    : undefined;

  const historyDateKey = weekDayDateKey || format(new Date(), 'yyyy-MM-dd');

  const { activeGroup, groups } = useActiveHistoryGroup(
    historyDateKey,
    productsHistory,
    'consumedAt'
  );

  let currentHistoryGroup;
  if (activeGroup || !productsHistory) {
    currentHistoryGroup = activeGroup;
  } else {
    currentHistoryGroup = {
      date: historyDateKey,
      items: [],
    };
  }

  console.log('==========================');
  console.log('==========================');
  console.log('==========================');
  console.log('groups', groups);
  console.log('activeGroup', activeGroup);
  console.log('currentHistoryGroup', currentHistoryGroup);

  const getWeekDaysMetrics = (groupsList?: GroupedByDate<HistoryProduct>[]) => {
    if (tab !== 'week' || !groupsList) return null;

    const { start: weekStart, end: weekEnd } = getDateBoundaries({
      tab: 'week',
    });

    if (!weekStart || !weekEnd) return [];

    const daysInInterval = eachDayOfInterval({
      start: weekStart,
      end: weekEnd,
    });

    return daysInInterval.map((currentDay) => {
      const dateKey = format(currentDay, 'yyyy-MM-dd');

      const group = groupsList.find((g) => g.date === dateKey);
      const nutritions = calculateNutritionSum(group?.items || []);

      return {
        dateKey,
        nutritions,
      };
    });
  };

  return {
    currentHistory,
    tab,
    currentHistoryGroup,
    weekDayDateKey,
    customFromKey,
    weekDaysMetrics: getWeekDaysMetrics(groups),
    averageHazardRate: calculateAverageHazardRate(currentHistory),
    averageCalories: calculateAverageCalories(currentGroups),
    customToKey,
    analyticsDetails,
  };
};
