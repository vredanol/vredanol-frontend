import { useFriendsQuery } from '@/entities/user';
import { UsersCarousel } from '@/features/user';

export const FriendsRations = () => {
  const { data: friends } = useFriendsQuery();

  return (
    <section className="card bg-accent-background rounded-b-[30px]!">
      <h2 className="text-center text-xl font-semibold">
        Смотрите рационы ваших
        <br />
        <span className="text-primary">друзей</span>
      </h2>
      <UsersCarousel users={friends} showFriendStatus={false} />
    </section>
  );
};
