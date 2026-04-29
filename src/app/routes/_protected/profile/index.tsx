import { MyProfile } from '@/pages/my-profile';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_protected/profile/')({
  component: MyProfile,
});
