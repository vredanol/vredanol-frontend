import { cn } from '../../lib/utils';
import { Button } from '../kit/button';
import type { TabItemsProps, TabItemProps } from './tab-items.types';

export const TabItem = ({
  className,
  isActive,
  children,
  ...props
}: TabItemProps) => {
  return (
    <Button
      size="sm"
      variant="tab"
      className={cn(
        'px-4.5',
        {
          'text-background bg-primary': isActive,
        },
        className
      )}
      {...props}>
      {children}
    </Button>
  );
};

export const TabItems = ({
  items,
  activeTabKey,
  onTabChange,
  className,
  children,
  ...props
}: TabItemsProps) => {
  return (
    <ul {...props} className={cn('flex gap-4', className)}>
      {items.map(({ key, label }) => (
        <li key={key}>
          <TabItem
            isActive={key === activeTabKey}
            onClick={() => onTabChange?.(key)}>
            {label}
          </TabItem>
        </li>
      ))}
      {children}
    </ul>
  );
};
