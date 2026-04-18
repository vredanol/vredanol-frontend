import { z } from 'zod';
import type { User } from '@/entities/user/types';
import type { MessageResponse } from '@/shared/types';

export const forgotPasswordSchema = z.object({
  email: z.string().email('Неверный формат электронной почты'),
});

export type ForgotPasswordRequest = z.infer<typeof forgotPasswordSchema>;
export type ForgotPasswordResponse = MessageResponse;

export const verifyCodeSchema = z.object({
  otp: z.number(),
});

export type VerifyCodeRequest = z.infer<typeof verifyCodeSchema>;
export type VerifyCodeResponse = User;

export const resetPasswordSchema = z.object({
  otp: z.number(),
});

export type ResetPasswordRequest = z.infer<typeof resetPasswordSchema>;
export type ResetPasswordResponse = User;
