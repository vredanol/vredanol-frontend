import { cn } from '../../lib/utils';
import { NoData } from '../no-data';
import type { ListProps } from './list.types';

export const List = <T,>({
  items,
  renderItem,
  className,
  isLoading,
  skeletonCount = 5,
  renderSkeleton,
  keyExtractor,
  emptyProps,
  liClassName,
  ...props
}: ListProps<T>) => {
  if (items && items.length === 0) {
    return <NoData {...emptyProps} />;
  }

  const getKey = (item: T, index: number): string | number => {
    if (keyExtractor) return keyExtractor(item);
    if (typeof item === 'string' || typeof item === 'number') return item;
    if (item && typeof item === 'object' && 'id' in item) {
      return (item as { id: string | number }).id;
    }
    return index;
  };

  return (
    <ul className={cn('flex flex-col gap-5', className)} {...props}>
      {items && !isLoading
        ? items.map((item, index) => (
            <li key={getKey(item, index)} className={liClassName}>
              {renderItem(item)}
            </li>
          ))
        : Array.from({ length: skeletonCount }, (_, index) => (
            <li key={index} className={liClassName}>
              {renderSkeleton(index)}
            </li>
          ))}
    </ul>
  );
};
