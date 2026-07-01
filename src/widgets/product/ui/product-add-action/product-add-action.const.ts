import { z } from 'zod';
import { startOfDay } from 'date-fns';

export const addProductSchema = z.object({
  dateKey: z.string().refine(
    (val) => {
      const inputDate = startOfDay(new Date(val));
      const today = startOfDay(new Date());
      return inputDate <= today;
    },
    { message: 'Некорректная дата' }
  ),
  time: z
    .string()
    .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Неверный формат времени'),
});
