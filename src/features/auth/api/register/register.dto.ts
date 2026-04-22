import { z } from 'zod';
import { emailSchema, passwordSchema } from '@/shared/lib/validation';
import type { User } from '@/entities/user';

export const registerSchema = z.object({
  nickname: z.string(),
  email: emailSchema,
  birthdate: z.string().date(),
  diseases: z.array(z.number()),
  excludedProducts: z.array(
    z.object({
      id: z.string(),
      reason: z.number(),
    })
  ),
  password: passwordSchema,
  policy: z.literal(true, {
    errorMap: () => ({ message: 'Необходимо согласие' }),
  }),
  height: z.number(),
  weight: z.number(),
  activityLevel: z.number(),
  gender: z.enum(['male', 'female']),
  avatar: z.number().optional(),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
export type RegisterInput = z.input<typeof registerSchema>;

export type RegisterRequest = z.infer<typeof registerSchema>;
export type RegisterResponse = User;
