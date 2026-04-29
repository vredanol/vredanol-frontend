import { useMutation, useQueryClient } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  FriendshipRequest,
  FriendshipResponse,
  GetUserProfileResponse,
} from './users.dto';
import { USER_QUERY_KEYS } from '../const';
import type { GetFriendsResponse } from '../me';
import type { UserForList } from '../../types';

type FriendshipMutationVars = {
  request: FriendshipRequest;
  targetFriend: UserForList;
};

export const useFriendshipMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ request, targetFriend }: FriendshipMutationVars) => {
      const response = await apiClient<FriendshipResponse>(
        API_ENDPOINTS.USERS.FRIENDSHIP(targetFriend.id),
        {
          method: 'POST',
          body: JSON.stringify(request),
        }
      );
      return response;
    },
    onMutate: async ({ request, targetFriend }) => {
      await queryClient.cancelQueries({
        queryKey: USER_QUERY_KEYS.friends(),
      });

      const previousFriends = queryClient.getQueryData(
        USER_QUERY_KEYS.friends()
      );

      const { action } = request;

      queryClient.setQueryData(
        USER_QUERY_KEYS.friends(),
        (draft: GetFriendsResponse = []) => {
          if (action === 'reject' || action === 'cancel-request') {
            return draft.filter((user) => user.id !== targetFriend.id);
          }

          if (action === 'remove-friend') {
            return draft.map((user) =>
              user.id === targetFriend.id
                ? { ...user, friendStatus: 'request-received' }
                : user
            );
          }

          if (action === 'accept') {
            return draft.map((user) =>
              user.id === targetFriend.id
                ? { ...user, friendStatus: 'friend' }
                : user
            );
          }

          // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
          if (action === 'send-request') {
            const isExist = draft.some((user) => user.id === targetFriend.id);
            if (isExist) {
              return draft.map((user) =>
                user.id === targetFriend.id
                  ? { ...user, friendStatus: 'request-sent' }
                  : user
              );
            }
            return [
              ...draft,
              { ...targetFriend, friendStatus: 'request-sent' },
            ];
          }

          return draft;
        }
      );

      return { previousFriends };
    },
    onError: (_error, _request, context) => {
      if (context?.previousFriends) {
        queryClient.setQueryData(
          USER_QUERY_KEYS.friends(),
          context.previousFriends
        );
      }
    },
    onSettled(data, _error, variables) {
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEYS.friends() });

      const targetFriendId = variables.targetFriend.id;

      if (data?.newFriendStatus) {
        queryClient.setQueryData(
          USER_QUERY_KEYS.profile(targetFriendId),
          (draft: GetUserProfileResponse) => ({
            ...draft,
            friendStatus: data.newFriendStatus,
          })
        );
      } else {
        queryClient.invalidateQueries({
          queryKey: USER_QUERY_KEYS.profile(targetFriendId),
        });
      }
    },
  });
};
