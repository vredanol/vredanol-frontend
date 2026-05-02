import { createFileRoute } from '@tanstack/react-router';
import { History } from '@/pages/history';
import { z } from 'zod';

const searchSchema = z.object({
  tab: z
    .enum(['products', 'scans'])
    .catch('products')
    .optional()
    .default('products'),
});

export const Route = createFileRoute('/_protected/history')({
  component: History,
  validateSearch: searchSchema,
});
