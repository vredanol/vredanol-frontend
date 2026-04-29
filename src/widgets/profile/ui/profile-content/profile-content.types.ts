import type { OtherUser, User } from '@/entities/user';

type BaseProps = React.HTMLAttributes<HTMLDivElement>;

export type ProfileContentProps =
  | (BaseProps & {
      isOther: true;
      user?: OtherUser;
    })
  | (BaseProps & {
      isOther: false;
      user?: User;
    });
