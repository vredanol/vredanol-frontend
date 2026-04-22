import { cn } from '@/shared/lib/utils';
import type { ExcludeProductCardProps } from './exclude-product-card.types';
import {
  Button,
  Popover,
  PopoverContent,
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
        'flex items-center justify-between gap-6 rounded-full px-4 py-2 shadow-md',
        className
      )}>
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="size-12 shrink-0 rounded-full shadow-md"
        />
        <span>{name}</span>
      </div>
      <Popover open={isOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            size="icon-lg"
            variant="white-primary"
            className="shadow-md"
            onClick={selected ? onDelete : () => setIsOpen((prev) => !prev)}>
            <Plus
              className={cn('size-6 transition-transform', {
                'rotate-45': selected,
              })}
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="shadows-md mt-3 w-full max-w-[320px] px-4 py-2"
          align="end">
          <ul className="flex flex-col">
            {PRODUCT_EXCLUDE_REASONS.map((reason, index) => (
              <li key={index}>
                <button
                  className="border-[rgba(141, 141, 141, 0.1)] w-full border-b py-2 text-left text-base last:mb-0 last:border-b-0"
                  type="button"
                  onClick={() => {
                    onAdd(index);
                    setIsOpen(false);
                  }}>
                  {reason}
                </button>
              </li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
};
