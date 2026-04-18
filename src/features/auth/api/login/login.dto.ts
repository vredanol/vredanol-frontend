import { z } from 'zod';
import { passwordSchema } from '@/shared/lib/validation';
import type { User } from '@/entities/user/types';

export const loginSchema = z.object({
  email: z.string().email('Неверный формат электронной почты'),
  password: passwordSchema,
  rememberMe: z.boolean().optional(),
});

// For forms, LoginSchema = LoginInput (usually input is what we deal with in rhf)
export type LoginSchema = z.infer<typeof loginSchema>;
export type LoginInput = z.input<typeof loginSchema>;

// Contracts
export type LoginRequest = z.infer<typeof loginSchema>; // Uses the same schema
export type LoginResponse = User;
