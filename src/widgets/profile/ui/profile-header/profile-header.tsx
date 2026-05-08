import { AvatarWithFallback } from '@/shared/ui';
import { Button, Separator, Skeleton } from '@/shared/ui/kit';
import { Pencil } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import type { ProfileHeaderProps } from './profile-header.types';
import { calculateAge } from '@/shared/lib/utils';

const Metric = ({
  title,
  value,
}: {
  title: string;
  value?: string | number;
}) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      {value ? <span>{value}</span> : <Skeleton className="h-6 w-10" />}
      <span className="text-muted">{title}</span>
    </div>
  );
};

export const ProfileHeader = ({
  avatar,
  nickname,
  id,
  height,
  weight,
  birthdate,
  isOther,
  className,
}: ProfileHeaderProps) => {
  return (
    <section className={className}>
      <header className="relative flex gap-4">
        <div className="w-36 shrink-0">
          <AvatarWithFallback
            index={avatar}
            className="absolute -top-22 size-36"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            {nickname ? (
              <h1 className="truncate text-2xl font-semibold text-[#007aff]">
                {nickname}
              </h1>
            ) : (
              <Skeleton className="h-8 w-2/3" />
            )}
            {!isOther && (
              <Button
                asChild
                variant="ghost"
                size="icon"
                aria-label="Редактировать профиль"
                className="text-muted shrink-0">
                <Link to="/profile/edit">
                  <Pencil className="size-4" />
                </Link>
              </Button>
            )}
          </div>
          <span className="text-muted">
            {id ? (
              `id: #${String(id).padStart(6, '0')}`
            ) : (
              <Skeleton className="mt-1 h-4 w-1/3" />
            )}
          </span>
        </div>
      </header>
      <div className="bg-background mt-5 flex items-center justify-between rounded-3xl p-4 shadow-md">
        <Metric
          title="лет"
          value={birthdate ? calculateAge(new Date(birthdate)) : undefined}
        />
        <Separator orientation="vertical" className="bg-muted my-2" />
        <Metric title="рост" value={height} />
        <Separator orientation="vertical" className="bg-muted my-2" />
        <Metric title="вес" value={weight} />
      </div>
    </section>
  );
};
