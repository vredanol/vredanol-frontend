import * as React from 'react';
import { Popover as PopoverPrimitive } from 'radix-ui';

import { cn } from '@/shared/lib/utils/index';
import { Button } from './button';

function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  align = 'center',
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'shadows-md bg-popover text-popover-foreground ring-foreground/10 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 z-50 mt-3 flex w-full max-w-[320px] origin-(--radix-popover-content-transform-origin) flex-col gap-2.5 rounded-lg p-2.5 px-4 py-2 text-sm shadow-md outline-hidden duration-100',
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="popover-header"
      className={cn('flex flex-col gap-0.5 text-sm', className)}
      {...props}
    />
  );
}

function PopoverTitle({ className, ...props }: React.ComponentProps<'h2'>) {
  return (
    <div
      data-slot="popover-title"
      className={cn('font-medium', className)}
      {...props}
    />
  );
}

function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="popover-description"
      className={cn('text-muted-foreground', className)}
      {...props}
    />
  );
}

function PopoverList({
  items,
  className,
  onItemSelect,
  selectedIndex,
  lastDestructive,
  wide,
  ...props
}: React.ComponentProps<'ul'> & {
  items: readonly string[];
  onItemSelect?: (item: string, index: number) => void;
  selectedIndex?: number;
  lastDestructive?: boolean;
  wide?: boolean;
}) {
  return (
    <ul
      data-slot="popover-list"
      className={cn('flex flex-col', className)}
      {...props}>
      {items.map((item, index) => (
        <li
          key={index}
          className={cn('last:[&>button]:mb-0 last:[&>button]:border-b-0', {
            'last:[&>button]:text-accent-destructive': lastDestructive,
            'first:[&>button]:pt-2 last:[&>button]:pb-2': wide,
          })}>
          <Button
            variant="white"
            className={cn(
              'border-[rgba(141, 141, 141, 0.1)] block h-auto w-full rounded-xl border-x-0 border-t-0 border-b px-0 py-2 text-left text-base font-normal whitespace-normal',
              index === selectedIndex && 'text-primary',
              wide && 'py-5'
            )}
            type="button"
            onClick={() => onItemSelect?.(item, index)}>
            {item}
          </Button>
        </li>
      ))}
    </ul>
  );
}

export {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  PopoverList,
};
