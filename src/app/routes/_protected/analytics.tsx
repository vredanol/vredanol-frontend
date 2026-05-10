import { createFileRoute } from '@tanstack/react-router';
import { Analytics } from '@/pages/analytics';
import { z } from 'zod';

const searchSchema = z.object({
  tab: z.enum(['day', 'week', 'month', 'custom']).catch('day').optional(),
  from: z.string().optional(),
  to: z.string().optional(),
});

export const Route = createFileRoute('/_protected/analytics')({
  component: Analytics,
  validateSearch: searchSchema,
});
