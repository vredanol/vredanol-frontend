import { useState } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  PopoverList,
  Button,
} from '../kit';
import { EllipsisVertical } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { ActionsPopoverProps } from './actions-popover.types';

export const ActionsPopover = ({
  actions,
  ariaLabel,
  className,
  lastDestructive = true,
}: ActionsPopoverProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          className={cn({ 'text-background bg-primary': isOpen }, className)}
          size="icon-sm"
          variant="white-primary"
          aria-label={ariaLabel}>
          <EllipsisVertical />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="mt-8">
        <PopoverList
          wide
          items={actions.map(({ title }) => title)}
          onItemSelect={(_, index) => {
            actions[index].cb();
            setIsOpen(false);
          }}
          lastDestructive={lastDestructive}
        />
      </PopoverContent>
    </Popover>
  );
};
