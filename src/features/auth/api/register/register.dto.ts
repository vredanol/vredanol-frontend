import { z } from 'zod';
import { passwordSchema } from '@/shared/lib/validation';
import type { User } from '@/entities/user/types';
import type { MessageResponse } from '@/shared/types';

export const registerSchema = z.object({
  email: z.string().email('Неверный формат электронной почты'),
  password: passwordSchema,
  nickname: z.string().optional(),
  policy: z.literal(true, {
    errorMap: () => ({ message: 'Необходимо согласие' }),
  }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;

export type RegisterRequest = User;
export type RegisterResponse = MessageResponse;
