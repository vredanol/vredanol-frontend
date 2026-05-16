import { createFileRoute } from '@tanstack/react-router';
import { Scan } from '@/pages/scan';
import { z } from 'zod';

const searchSchema = z.object({
  showResult: z.boolean().optional(),
});

export const Route = createFileRoute('/_protected/scan/')({
  component: Scan,
  validateSearch: searchSchema,
});
