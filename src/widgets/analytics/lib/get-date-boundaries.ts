import { parseDateKey } from '@/shared/lib/utils';
import { startOfDay, endOfDay, startOfWeek, startOfMonth } from 'date-fns';

type DateRangeOptions = {
  tab?: string;
  weekDayDateKey?: string;
  customFromKey?: string;
  customToKey?: string;
};

export const getDateBoundaries = ({
  tab,
  weekDayDateKey,
  customFromKey,
  customToKey,
}: DateRangeOptions) => {
  const now = new Date();
  let start: Date | null = null;
  let end: Date | null = null;

  switch (tab) {
    case 'day': {
      start = startOfDay(now);
      end = endOfDay(now);
      break;
    }
    case 'week': {
      if (weekDayDateKey) {
        const targetDate = parseDateKey(weekDayDateKey);
        start = startOfDay(targetDate);
        end = endOfDay(targetDate);
      } else {
        start = startOfWeek(now, { weekStartsOn: 1 });
        end = endOfDay(now);
      }
      break;
    }
    case 'month': {
      start = startOfMonth(now);
      end = now;
      break;
    }
    case 'custom': {
      start = customFromKey ? startOfDay(parseDateKey(customFromKey)) : null;
      end = customToKey ? endOfDay(parseDateKey(customToKey)) : null;
      break;
    }
    default: {
      start = null;
      end = null;
      break;
    }
  }
  console.log(start?.toISOString());
  console.log(end?.toISOString());

  return { start: start?.toISOString(), end: end?.toISOString() };
};
