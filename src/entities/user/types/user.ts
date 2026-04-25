import { z } from 'zod';
import type { achievementSchema, userSchema } from '../model';

export type UserAchievement = z.infer<typeof achievementSchema>;

export type User = z.infer<typeof userSchema>;
