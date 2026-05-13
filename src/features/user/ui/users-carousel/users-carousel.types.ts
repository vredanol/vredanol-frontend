import type { UserForList } from '@/entities/user';

export type UsersCarouselProps = {
  users?: UserForList[];
  className?: string;
  showFriendStatus?: boolean;
};
