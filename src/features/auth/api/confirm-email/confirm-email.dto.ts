import { z } from 'zod';
import type { User } from '@/entities/user/types';

export const confirmEmailSchema = z.object({
  otp: z.number(),
});

export type ConfirmEmailRequest = z.infer<typeof confirmEmailSchema>;
export type ConfirmEmailResponse = User;
