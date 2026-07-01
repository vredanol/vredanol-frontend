import { AvatarWithFallback } from '@/shared/ui';
import type { UserCardProps } from './user-card.types';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/shared/ui/kit';
import { Link } from '@tanstack/react-router';
import { calculateAge, cn } from '@/shared/lib/utils';
import pluralize from 'plural-ru';

export const UserCard = ({ user, className, ...props }: UserCardProps) => {
  const { avatar, id, nickname, birthdate } = user;

  const age = calculateAge(new Date(birthdate));

  const ageWord = pluralize(age, 'год', 'года', 'лет');

  return (
    <div
      {...props}
      className={cn(
        'bg-background flex w-full justify-between gap-5 overflow-hidden rounded-full px-4 py-3 shadow-md',
        className
      )}>
      <div className="flex min-w-0 items-center gap-5">
        <AvatarWithFallback index={avatar} className="size-15.5 shrink-0" />
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-base font-semibold text-[#007aff]">
            {nickname}
          </span>
          <span className="text-sm">
            {age} {ageWord}
          </span>
          <span className="text-muted text-xs">
            id: {String(id).padStart(6, '0')}
          </span>
        </div>
      </div>
      <Button
        aria-label={`Перейти к профилю ${nickname}`}
        variant="primary"
        size="icon-xl"
        className="shrink-0"
        asChild>
        <Link
          to="/profile/$userId"
          params={{
            userId: String(id),
          }}>
          <ChevronRight className="size-10" />
        </Link>
      </Button>
    </div>
  );
};
