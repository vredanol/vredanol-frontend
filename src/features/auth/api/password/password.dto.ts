import { z } from 'zod';
import type { MessageResponse } from '@/shared/types';
import { emailSchema, passwordSchema } from '@/shared/lib/validation';
import { OTP_LENGTH } from '../../const';

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export type ForgotPasswordRequest = z.infer<typeof forgotPasswordSchema>;
export type ForgotPasswordResponse = MessageResponse;

export const passwordVerifyCodeSchema = z.object({
  otp: z
    .string()
    .length(OTP_LENGTH, `Код должен состоять из ${OTP_LENGTH} символов`),
});

export type PasswordVerifyCodeRequest = z.infer<
  typeof passwordVerifyCodeSchema
>;
export type PasswordVerifyCodeResponse = MessageResponse;

export const resetPasswordSchema = z
  .object({
    newPassword: passwordSchema,
    confirmNewPassword: passwordSchema,
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmNewPassword'],
  });

export type ResetPasswordRequest = z.infer<typeof resetPasswordSchema>;
export type ResetPasswordResponse = MessageResponse;

// null request
export type PasswordResendVerifyCodeResponse = MessageResponse;
