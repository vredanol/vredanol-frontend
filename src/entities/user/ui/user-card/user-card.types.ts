import type { UserForList } from '../../types';

export type UserCardProps = React.HTMLAttributes<HTMLDivElement> & {
  user: UserForList;
};
