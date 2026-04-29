export const BUTTONS_CONFIG = {
  none: [
    {
      text: 'Добавить в друзья',
      variant: 'primary',
      action: 'send-request',
    },
  ],
  'request-sent': [
    {
      text: 'Отменить заявку в друзья',
      variant: 'black',
      action: 'cancel-request',
    },
  ],
  'request-received': [
    {
      text: 'Принять',
      variant: 'primary',
      action: 'accept',
    },
    {
      text: 'Отклонить',
      variant: 'black',
      action: 'reject',
    },
  ],
  friend: [
    {
      text: 'Удалить из друзей',
      variant: 'black',
      action: 'remove-friend',
    },
  ],
} as const;

export const SUCCESS_MESSAGES = {
  'send-request': 'Заявка отправлена',
  'cancel-request': 'Заявка отменена',
  accept: 'Заявка принята',
  reject: 'Заявка отклонена',
  'remove-friend': 'Пользователь удален из друзей',
} as const;
