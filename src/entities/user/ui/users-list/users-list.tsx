// import styles from './users-list.module.css';
import { NoData } from '@/shared/ui';
import type { UsersListProps } from './users-list.types';
import { cn } from '@/shared/lib/utils';
import { UserCard } from '../user-card';
import { Skeleton } from '@/shared/ui/kit';

export const UsersList = ({ users, className }: UsersListProps) => {
  if (users && users.length === 0) {
    return <NoData description="Ничего не найдено" />;
  }
  return (
    <ul className={cn('flex flex-col gap-5', className)}>
      {users
        ? users.map((user) => (
            <li key={user.id}>
              <UserCard user={user} />
            </li>
          ))
        : Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} className="h-21.5 w-full rounded-full" />
          ))}
    </ul>
  );
};
