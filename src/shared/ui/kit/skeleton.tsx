import { cn } from '@/shared/lib/utils/index';

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn('bg-muted/25 animate-pulse rounded-xl', className)}
      {...props}
    />
  );
}

export { Skeleton };
