import { createFileRoute } from '@tanstack/react-router';
import { Analytics } from '@/pages/analytics';
import { z } from 'zod';

const searchSchema = z.object({
  tab: z.enum(['day', 'week', 'month', 'custom']).catch('day').optional(),
  weekDayDate: z.string().optional(), // if tab === week
  fromDate: z.string().optional(), // if tab === custom
  toDate: z.string().optional(), // if tab === custom
});

export const Route = createFileRoute('/_protected/analytics')({
  component: Analytics,
  validateSearch: searchSchema,
});
