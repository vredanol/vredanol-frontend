import { createFileRoute } from '@tanstack/react-router';
import { Register } from '@/pages/register';
import { z } from 'zod';

const searchSchema = z.object({
  step: z.number().catch(0).optional(),
});

export const Route = createFileRoute('/_auth/register')({
  component: Register,
  validateSearch: searchSchema,
});
