import { createFileRoute } from '@tanstack/react-router';
import { YaOauth } from '@/pages/ya-oauth';
import { z } from 'zod';

const searchSchema = z.object({
  code: z.string().optional(),
  state: z.string().optional(),
});

export const Route = createFileRoute('/_auth/ya-oauth')({
  component: YaOauth,
  validateSearch: searchSchema,
});
