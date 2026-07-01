import { createFileRoute } from '@tanstack/react-router';
import { Policy } from '@/pages/policy';

export const Route = createFileRoute('/policy')({
  component: Policy,
});
