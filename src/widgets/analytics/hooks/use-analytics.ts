import {
  useProductsHistoryQuery,
  type HistoryProduct,
} from '@/features/history';
import { groupByDate, type GroupedByDate } from '@/shared/lib/utils';
import { getRouteApi } from '@tanstack/react-router';

const routeApi = getRouteApi('/_protected/analytics');

export const useAnalytics = () => {
  const { data: productsHistory } = useProductsHistoryQuery();

  const { tab, weekDayDate, fromDate, toDate } = routeApi.useSearch();

  const calculateNutrition = (history: HistoryProduct[]) => {
    return history.reduce(
      (acc, product) => {
        acc.calories += product.calories;
        acc.proteins += product.proteins;
        acc.fats += product.fats;
        acc.carbohydrates += product.carbohydrates;
        return acc;
      },
      {
        calories: 0,
        proteins: 0,
        fats: 0,
        carbohydrates: 0,
      }
    );
  };

  const calculateAverageMetrics = (history: HistoryProduct[]) => {
    const sum = history.reduce(
      (acc, product) => {
        acc.calories += product.calories;
        acc.hazardRate += product.hazardRate;
        return acc;
      },
      {
        calories: 0,
        hazardRate: 0,
      }
    );
    const safeDivider = Math.max(history.length, 1);

    return {
      calories: sum.calories / safeDivider,
      hazardRate: sum.hazardRate / safeDivider,
    };
  };

  const currentHistory = productsHistory?.filter((product) => {
    const consumedAt = new Date(product.consumedAt);
    const weekTargetDayDate = weekDayDate && new Date(weekDayDate);

    const now = new Date();

    switch (tab) {
      case 'day': {
        return (
          now.toLocaleDateString('en-CA') ===
          consumedAt.toLocaleDateString('en-CA')
        );
      }
      case 'week': {
        if (weekTargetDayDate) {
          return (
            weekTargetDayDate.toLocaleDateString('en-CA') ===
            consumedAt.toLocaleDateString('en-CA')
          );
        }

        const dayOfWeek = now.getDay();
        const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - diffToMonday);
        startOfWeek.setHours(0, 0, 0, 0);

        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59, 999);

        return consumedAt >= startOfWeek && consumedAt <= endOfWeek;
      }
      case 'month': {
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        return firstDayOfMonth <= consumedAt && consumedAt <= now;
      }
      case 'custom': {
        const from = fromDate ? new Date(fromDate) : null;
        const to = toDate ? new Date(toDate) : null;

        if (from) from.setHours(0, 0, 0, 0);
        if (to) to.setHours(23, 59, 59, 999);

        if (from || to) {
          const matchFrom = from ? consumedAt >= from : true;
          const matchTo = to ? consumedAt <= to : true;
          return matchFrom && matchTo;
        } else {
          // TODO NAVIGATE or from or to
          return;
        }
      }
      default: {
        return true;
      }
    }
  });

  const averageMetrics =
    currentHistory && calculateAverageMetrics(currentHistory);

  const groups =
    productsHistory && groupByDate(productsHistory, (item) => item.consumedAt);

  const getCurrentHistoryGroup = (groups: GroupedByDate<HistoryProduct>[]) => {
    const date = (
      weekDayDate ? new Date(weekDayDate) : new Date()
    ).toLocaleDateString('en-CA');

    const found = groups.find((group) => group.date === date);

    return found || { date, items: [] };
  };

  const currentHistoryGroup = groups && getCurrentHistoryGroup(groups);

  const getWeekDaysMetrics = (groups: GroupedByDate<HistoryProduct>[]) => {
    const days = [];
    const now = new Date();
    const dayOfWeek = now.getDay();
    const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

    const endOfWeek = new Date(now);
    endOfWeek.setHours(23, 59, 59, 999);

    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - diffToMonday);
    startOfWeek.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek);
      currentDay.setDate(startOfWeek.getDate() + i);
      if (currentDay > endOfWeek) break;

      const group = groups.find(
        (group) => group.date === currentDay.toLocaleDateString('en-CA')
      );
      const nutritions = calculateNutrition(group?.items || []);

      days.push({
        date: currentDay.toISOString(),
        nutritions,
      });
    }

    return days;
  };

  const weekDaysMetrics = groups && getWeekDaysMetrics(groups);

  return {
    currentHistory,
    tab,
    currentHistoryGroup,
    weekDayDate,
    fromDate,
    toDate,
    weekDaysMetrics,
    averageMetrics,
  };
};
