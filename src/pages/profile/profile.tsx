import { NavBar } from '@/widgets/nav-bar';
import { GeneralLayout } from '@/shared/ui';
import { ExcludedProductsLink } from '@/features/excluded-products';
import { useMeQuery } from '@/entities/user';
import {
  ProfileDiseases,
  ProfileHeader,
  ProfileAchievements,
} from '@/widgets/profile';

export const Profile = () => {
  const { data: user } = useMeQuery();

  const avatarIndexBg = user?.avatar || 0;

  return (
    <GeneralLayout
      contentCn="px-0"
      footer={
        <>
          <ExcludedProductsLink />
          <NavBar className="my-4" />
        </>
      }
      className="p-0">
      <img
        src={`/images/avatars/image-${avatarIndexBg}.png`}
        alt={`Аватар №${avatarIndexBg}`}
        className="absolute -top-25 left-0 -z-1 h-auto w-full opacity-50 blur-2xl"
      />
      <div className="bg-accent-background relative mt-18 flex flex-1 flex-col gap-5 rounded-t-[30px] px-4 pt-8">
        <ProfileHeader
          avatar={user?.avatar}
          nickname={user?.nickname}
          id={user?.id}
          height={user?.height}
          weight={user?.weight}
          birthdate={user?.birthdate}
        />
        <ProfileDiseases diseases={user?.diseases} />
        <ProfileAchievements achievements={user?.achievements} />
      </div>
    </GeneralLayout>
  );
};
