import { createFileRoute } from '@tanstack/react-router';
import { Analytics } from '@/pages/analytics';
import { z } from 'zod';

const searchSchema = z.object({
  tab: z.enum(['day', 'week', 'month', 'custom']).catch('day').optional(),
  weekDayDateKey: z.string().optional(), // if tab === week
  customFromKey: z.string().optional(), // if tab === custom
  customToKey: z.string().optional(), // if tab === custom
});

export const Route = createFileRoute('/_protected/analytics/')({
  component: Analytics,
  validateSearch: searchSchema,
});
