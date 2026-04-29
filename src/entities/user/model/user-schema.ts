import { emailSchema } from '@/shared/lib/validation';
import { z } from 'zod';

export const achievementSchema = z.object({
  id: z.number(),
  receiveDate: z.string(),
});

export const userSchema = z.object({
  id: z.number(),
  nickname: z.string(),
  email: emailSchema,
  birthdate: z.string().date(),
  diseases: z.array(z.number()),
  height: z.number(),
  weight: z.number(),
  caloriesNorm: z.number(),
  activityLevel: z.number(),
  gender: z.number(),
  avatar: z.number(),
  achievements: z.array(achievementSchema),
});
