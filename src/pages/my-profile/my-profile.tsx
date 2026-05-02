import { NavBar } from '@/widgets/nav-bar';
import { GeneralLayout } from '@/shared/ui';
import { ExcludedProductsLink } from '@/features/excluded-products';
import { useMeQuery } from '@/entities/user';
import { ProfileContent } from '@/widgets/profile';

export const MyProfile = () => {
  const { data: user } = useMeQuery();

  return (
    <GeneralLayout
      contentCn="px-0"
      footer={
        <>
          <ExcludedProductsLink />
          <NavBar className="mt-4 mb-5" />
        </>
      }
      className="p-0">
      <ProfileContent user={user} isOther={false} />
    </GeneralLayout>
  );
};
