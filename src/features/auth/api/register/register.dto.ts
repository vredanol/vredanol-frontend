import { z } from 'zod';
import { passwordSchema } from '@/shared/lib/validation';
import { userSchema, type User } from '@/entities/user';

export const registerSchema = userSchema
  .pick({
    nickname: true,
    email: true,
    birthdate: true,
    diseases: true,
    height: true,
    weight: true,
    activityLevel: true,
    gender: true,
    avatar: true,
  })
  .extend({
    password: passwordSchema,
    excludedProducts: z.array(
      z.object({
        id: z.number(),
        reason: z.number(),
      })
    ),
    policy: z.literal(true, {
      errorMap: () => ({ message: 'Необходимо согласие' }),
    }),
  });

export type RegisterSchema = z.infer<typeof registerSchema>;
export type RegisterInput = z.input<typeof registerSchema>;

export type RegisterRequest = Omit<z.infer<typeof registerSchema>, 'policy'>;
export type RegisterResponse = User;
