import { Skeleton } from '@/shared/ui/kit';
import { cn } from '@/shared/lib/utils';

export const ProductActionsSkeletons = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn('flex flex-col gap-2', className)} {...props}>
      <div className="flex gap-2">
        <Skeleton className="h-12.5 grow-3" />
        <Skeleton className="h-12.5 grow-2" />
      </div>
      <Skeleton className="h-12.5 w-full" />
    </div>
  );
};
