import { createFileRoute } from '@tanstack/react-router';
import { History } from '@/pages/history';
import { z } from 'zod';

const searchSchema = z.object({
  tab: z
    .enum(['products', 'scans'])
    .catch('products')
    .optional()
    .default('products'),
  action: z.enum(['add', 'replace', 'delete']).optional(),
  date: z.string().optional(),
  targetId: z.number().optional(),
});

export const Route = createFileRoute('/_protected/history/')({
  component: History,
  validateSearch: searchSchema,
});
