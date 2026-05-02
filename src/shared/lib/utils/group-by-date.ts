export type GroupedByDate<T> = {
  date: string;
  items: T[];
};

/**
 * Группирует массив элементов по дням.
 * * @param data Массив данных
 * @param getDate Строковый геттер (callback), возвращающий ISO дату
 * @returns Массив объектов вида { date: 'YYYY-MM-DD', items: T[] }
 */
export const groupByDate = <T>(
  data: T[],
  getDate: (item: T) => string
): GroupedByDate<T>[] => {
  const groupedObj = data.reduce(
    (acc, item) => {
      const isoDate = getDate(item);

      if (!isoDate) return acc;

      const dateObj = new Date(isoDate);
      const dateKey = dateObj.toLocaleDateString('en-CA'); // Вернет "yyyy-mm-dd" с учетом локального часового пояса пользователя

      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }

      acc[dateKey].push(item);
      return acc;
    },
    {} as Record<string, T[]>
  );

  return Object.entries(groupedObj)
    .map(([date, items]) => ({ date, items }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
