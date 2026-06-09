import type { User } from '@/entities/user';

export type ProfileHeaderProps = Partial<
  Pick<
    User,
    | 'avatar'
    | 'nickname'
    | 'caloriesNorm'
    | 'id'
    | 'height'
    | 'weight'
    | 'birthdate'
  >
> & {
  className?: string;
  isOther?: boolean;
};
