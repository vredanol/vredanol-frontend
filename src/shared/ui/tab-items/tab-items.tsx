import { cn } from '../../lib/utils';
import { Button } from '../kit/button';
import type { TabItemsProps } from './tab-items.types';

export const TabItems = ({
  items,
  activeTabKey,
  onTabChange,
  className,
  ...props
}: TabItemsProps) => {
  return (
    <ul {...props} className={cn('flex gap-4', className)}>
      {items.map(({ key, label }) => (
        <li key={key}>
          <Button
            size="sm"
            variant="white"
            className={cn(
              'text-muted hover:text-background hover:bg-primary rounded-full shadow-md hover:opacity-100',
              {
                'text-background bg-primary': key === activeTabKey,
              }
            )}
            onClick={() => onTabChange?.(key)}>
            {label}
          </Button>
        </li>
      ))}
    </ul>
  );
};
