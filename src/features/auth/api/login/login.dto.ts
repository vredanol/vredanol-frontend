import { z } from 'zod';
import { passwordSchema, emailSchema } from '@/shared/lib/validation';
import type { User } from '@/entities/user';

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

// For forms, LoginSchema = LoginInput (usually input is what we deal with in rhf)
export type LoginSchema = z.infer<typeof loginSchema>;
export type LoginInput = z.input<typeof loginSchema>;

// Contracts
export type LoginRequest = z.infer<typeof loginSchema>; // Uses the same schema
export type LoginResponse = User;
