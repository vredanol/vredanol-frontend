import { parse } from 'date-fns';

export const updateDateWithTime = (date: string | Date, time: Date) => {
  const targetDate = new Date(date);

  targetDate.setHours(
    time.getHours(),
    time.getMinutes(),
    time.getSeconds(),
    time.getMilliseconds()
  );

  return targetDate;
};

export const parseDateKey = (dateKey: string) => {
  return parse(dateKey, 'yyyy-MM-dd', new Date());
};
