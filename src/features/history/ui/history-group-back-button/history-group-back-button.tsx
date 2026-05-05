import { EllipsisVertical } from 'lucide-react';
import { Button } from '@/shared/ui/kit';
import type { HistoryGroupBackButtonProps } from './history-group-back-button.types';

export const HistoryGroupBackButton = ({
  onClick,
  ariaLabel = 'Назад',
}: HistoryGroupBackButtonProps) => {
  return (
    <Button
      className="text-background bg-primary"
      size="icon-sm"
      variant="white-primary"
      aria-label={ariaLabel}
      onClick={onClick}>
      <EllipsisVertical />
    </Button>
  );
};
