import { createFileRoute } from '@tanstack/react-router';
import { ChangePassword } from '@/pages/change-password';

export const Route = createFileRoute('/_protected/profile/change-password')({
  component: ChangePassword,
});
