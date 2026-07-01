export type FriendStatus =
  | 'none'
  | 'request-sent'
  | 'request-received'
  | 'friend';

export type FriendshipAction =
  | 'send-request'
  | 'cancel-request'
  | 'accept'
  | 'reject'
  | 'remove-friend';
