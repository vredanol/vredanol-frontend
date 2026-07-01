import { createFileRoute } from '@tanstack/react-router';
import { ChangePassword } from '@/pages/change-password';
import { z } from 'zod';

const searchSchema = z.object({
  step: z.number().catch(0).optional(),
});

export const Route = createFileRoute('/_protected/profile/change-password')({
  component: ChangePassword,
  validateSearch: searchSchema,
});
