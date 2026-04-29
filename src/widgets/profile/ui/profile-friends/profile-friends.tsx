import { useFriendsQuery } from '@/entities/user';
import { UsersSearchDialog, UsersCarousel } from '@/features/user';
import type { ProfileFriendsProps } from './profile-friends.types';

export const ProfileFriends = ({ ...props }: ProfileFriendsProps) => {
  const { data: friends } = useFriendsQuery();

  return (
    <section {...props}>
      <h2 className="mb-4 text-xl font-semibold">Следим за питанием вместе</h2>
      <div className="bg-background flex gap-5 rounded-xl pl-3 shadow-md">
        <div className="py-4">
          <UsersSearchDialog />
        </div>
        <UsersCarousel users={friends} className="py-4" />
      </div>
    </section>
  );
};
