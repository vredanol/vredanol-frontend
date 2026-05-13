import type { UsersCarouselProps } from './users-carousel.types';
import { AvatarWithFallback, NoData, DraggableCarousel } from '@/shared/ui';
import { Button, Skeleton } from '@/shared/ui/kit';
import { Link } from '@tanstack/react-router';
import { Clock } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import type { FriendStatus } from '@/entities/user';

export const UsersCarousel = ({
  users,
  className,
  showFriendStatus = true,
  ...props
}: UsersCarouselProps) => {
  if (users && users.length === 0) {
    return <NoData description="Пока нет друзей" />;
  }

  const isPendingFriend = (friendStatus: FriendStatus) => {
    return (
      friendStatus === 'request-received' || friendStatus === 'request-sent'
    );
  };

  return (
    <DraggableCarousel
      className={cn('min-w-0', className)}
      items={users}
      carouselItemClassName="basis-15"
      {...props}
      renderItem={({ avatar, id, nickname, friendStatus }, index) => (
        <Button
          key={index}
          asChild
          variant="ghost"
          size="none"
          className="text-muted relative flex w-15 flex-col justify-center gap-2.5 rounded-none hover:opacity-100!">
          <Link
            to="/profile/$userId"
            params={{
              userId: String(id),
            }}>
            <div className="relative size-15">
              <AvatarWithFallback
                index={avatar}
                className={cn('size-full', {
                  'brightness-50':
                    showFriendStatus && isPendingFriend(friendStatus),
                })}
              />
              {showFriendStatus && isPendingFriend(friendStatus) && (
                <Clock className="text-background absolute top-1/2 left-1/2 size-9 -translate-x-1/2 -translate-y-1/2" />
              )}
            </div>
            <span className="max-w-15 truncate text-center text-xs font-semibold">
              {nickname}
            </span>
          </Link>
        </Button>
      )}
      fallbackItem={
        <div className="flex w-15 flex-col justify-center gap-2.5">
          <Skeleton className="size-15 rounded-full" />
          <Skeleton className="h-3 w-full" />
        </div>
      }
    />
  );
};
