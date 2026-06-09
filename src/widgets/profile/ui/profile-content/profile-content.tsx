import { cn } from '@/shared/lib/utils';
import {
  ProfileDiseases,
  ProfileAchievements,
  ProfileFriends,
  ProfileHeader,
} from '..';
import type { ProfileContentProps } from './profile-content.types';

export const ProfileContent = ({
  isOther,
  user,
  className,
  ...props
}: ProfileContentProps) => {
  const avatarIndexBg = user?.avatar || 0;

  return (
    <div {...props} className={cn('pt-safe-0 flex h-full flex-col', className)}>
      <img
        src={`/images/avatars/image-${avatarIndexBg}.png`}
        alt={`Аватар №${avatarIndexBg}`}
        className="absolute -top-25 left-0 -z-1 h-auto w-full opacity-50 blur-2xl"
      />
      <div className="bg-accent-background relative mt-18 flex flex-1 flex-col gap-5 rounded-t-[30px] px-4 pt-8 pb-2">
        <ProfileHeader
          isOther={isOther}
          avatar={user?.avatar}
          nickname={user?.nickname}
          id={user?.id}
          height={isOther ? undefined : user?.height}
          weight={isOther ? undefined : user?.weight}
          caloriesNorm={isOther ? undefined : user?.caloriesNorm}
          birthdate={user?.birthdate}
        />
        {!isOther && <ProfileDiseases diseases={user?.diseases} />}
        {!isOther && <ProfileAchievements achievements={user?.achievements} />}
        {!isOther && <ProfileFriends />}
      </div>
    </div>
  );
};
