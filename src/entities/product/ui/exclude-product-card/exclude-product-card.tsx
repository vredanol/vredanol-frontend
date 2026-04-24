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
        <PopoverContent
          className="shadows-md mt-3 w-full max-w-[320px] px-4 py-2"
          align="end">
          <ul className="flex flex-col">
            {PRODUCT_EXCLUDE_REASONS.map((reason, index) => (
              <li
                key={index}
                className="last:[&>button]:mb-0 last:[&>button]:border-b-0">
                <Button
                  variant="white"
                  className="border-[rgba(141, 141, 141, 0.1)] block h-auto w-full rounded-none border-x-0 border-t-0 border-b px-0 py-2 text-left text-base font-normal whitespace-normal"
                  type="button"
                  onClick={() => {
                    onAdd({
                      ...product,
                      reason: index,
                    });
                    setIsOpen(false);
                  }}>
                  {reason}
                </Button>
              </li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
};
