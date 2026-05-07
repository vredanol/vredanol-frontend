import type { BackButtonProps } from './back-button.types';
import { ChevronLeft, X } from 'lucide-react';
import { useRouter } from '@tanstack/react-router';
import { Button } from '../kit';
import { cn } from '../../lib/utils';

export const BackButton = ({
  onClick,
  className,
  isX,
  ...props
}: BackButtonProps) => {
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
      className={cn(
        'absolute top-9 left-4',
        {
          'text-muted top-6 right-4 left-auto': isX,
        },
        className
      )}
      {...props}>
      {isX ? <X className="size-7" /> : <ChevronLeft className="size-7" />}
    </Button>
  );
};
