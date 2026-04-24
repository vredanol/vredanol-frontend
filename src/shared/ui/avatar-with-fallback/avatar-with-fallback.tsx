import { Avatar, AvatarImage, AvatarFallback } from '../kit';
import type { AvatarWithFallbackProps } from './avatar-with-fallback.types';

export const AvatarWithFallback = ({
  index,
  className,
}: AvatarWithFallbackProps) => {
  return (
    <Avatar className={className}>
      <AvatarImage
        src={`/images/avatars/image-${index}.png`}
        alt={`Аватар №${index}`}
      />
      <AvatarFallback>ВН</AvatarFallback>
    </Avatar>
  );
};
