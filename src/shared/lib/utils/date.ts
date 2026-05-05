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
