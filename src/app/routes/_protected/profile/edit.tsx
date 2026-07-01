import { createFileRoute } from '@tanstack/react-router';
import { EditProfile } from '@/pages/edit-profile';

export const Route = createFileRoute('/_protected/profile/edit')({
  component: EditProfile,
});
