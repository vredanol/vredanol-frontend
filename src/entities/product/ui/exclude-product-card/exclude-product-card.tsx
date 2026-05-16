import { cn } from '@/shared/lib/utils';
import type { ExcludeProductCardProps } from './exclude-product-card.types';
import {
  Button,
  Popover,
  PopoverContent,
  PopoverList,
  PopoverTrigger,
} from '@/shared/ui/kit';
import { Plus } from 'lucide-react';
import { PRODUCT_EXCLUDE_REASONS } from '../../const';
import { useState } from 'react';

export const ExcludeProductCard = ({
  className,
  product,
  onAdd,
  onDelete,
  selected,
  ...props
}: ExcludeProductCardProps) => {
  const { image, name } = product;

  const [isOpen, setIsOpen] = useState(false);

  const onOpenChange = (target: boolean) => {
    if (!selected && target !== true) {
      setIsOpen(target);
    }
  };

  return (
    <div
      {...props}
      className={cn(
        'bg-background flex items-center justify-between gap-6 rounded-full px-4 py-2 shadow-md',
        className
      )}>
      <div className="flex min-w-0 items-center gap-4">
        <img
          src={image}
          alt={name}
          className="size-12 shrink-0 rounded-full shadow-md"
        />
        <div className="truncate">{name}</div>
      </div>
      <Popover open={isOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            size="icon-lg"
            variant="white-primary"
            onClick={
              selected
                ? () => onDelete(product)
                : () => setIsOpen((prev) => !prev)
            }>
            <Plus
              className={cn('size-6 transition-transform', {
                'rotate-45': selected,
              })}
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverList
            items={PRODUCT_EXCLUDE_REASONS}
            onItemSelect={(_, index) => {
              onAdd({
                ...product,
                reason: index,
              });
              setIsOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};
