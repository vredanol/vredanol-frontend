import type { BackButtonProps } from './back-button.types';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from '@tanstack/react-router';
import { Button } from '../kit';

export const BackButton = ({ onClick, ...props }: BackButtonProps) => {
  const router = useRouter();

  const handleBack = () => {
    if (onClick) {
      onClick();
    } else {
      router.history.back();
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleBack}
      className="absolute top-9 left-4"
      {...props}>
      <ChevronLeft className="size-7" />
    </Button>
  );
};
