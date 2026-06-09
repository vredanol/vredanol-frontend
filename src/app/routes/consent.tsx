import { createFileRoute } from '@tanstack/react-router';
import { Consent } from '@/pages/consent';

export const Route = createFileRoute('/consent')({
  component: Consent,
});
