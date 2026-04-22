import { z } from 'zod';

export const emailSchema = z
  .string()
  .email('Неверный формат электронной почты');
