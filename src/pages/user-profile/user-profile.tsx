import { GeneralLayout } from '@/shared/ui';
import {
  useFriendshipMutation,
  useUserProfileQuery,
  type FriendshipAction,
} from '@/entities/user';
import { ProfileContent } from '@/widgets/profile';
import { useParams } from '@tanstack/react-router';
import { Button, Skeleton, toast } from '@/shared/ui/kit';
import { BUTTONS_CONFIG, SUCCESS_MESSAGES } from './user-profile.const';

export const UserProfile = () => {
  const { userId } = useParams({ strict: false });
  const { data: user } = useUserProfileQuery(Number(userId));

  const { mutateAsync: friendshipMutateAsync, isPending } =
    useFriendshipMutation();

  const friendStatus = user?.friendStatus;

  const submitAction = async (action: FriendshipAction) => {
    try {
      if (!user) {
        throw new Error('Пользователь не найден');
      }

      await friendshipMutateAsync({
        request: { action },
        targetFriend: { ...user, id: Number(userId) },
      });

      toast.success(SUCCESS_MESSAGES[action]);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Ошибка взаимодействия с пользователем'
      );
    }
  };

  const currentButtons = friendStatus ? BUTTONS_CONFIG[friendStatus] : [];

  return (
    <GeneralLayout
      contentCn="px-0"
      footer={
        <>
          <div className="mb-14 flex gap-4">
            {!user && <Skeleton className="h-12.5 w-full" />}
            {currentButtons.map(({ text, variant, action }) => (
              <Button
                key={action}
                variant={variant}
                loading={isPending}
                className="grow"
                onClick={() => submitAction(action)}>
                {text}
              </Button>
            ))}
          </div>
        </>
      }
      className="p-0">
      <ProfileContent user={user} isOther />
    </GeneralLayout>
  );
};
