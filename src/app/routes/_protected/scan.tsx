import { createFileRoute } from '@tanstack/react-router';
import { Scan } from '@/pages/scan';

export const Route = createFileRoute('/_protected/scan')({
  component: Scan,
});
