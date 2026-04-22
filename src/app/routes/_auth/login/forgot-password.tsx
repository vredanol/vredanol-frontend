import { createFileRoute } from '@tanstack/react-router';
import { ForgotPassword } from '@/pages/forgot-password';
import { z } from 'zod';

const searchSchema = z.object({
  step: z.number().catch(0).optional(),
});

export const Route = createFileRoute('/_auth/login/forgot-password')({
  component: ForgotPassword,
  validateSearch: searchSchema,
});
