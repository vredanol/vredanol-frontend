import { Skeleton } from '@/shared/ui/kit';
import type { ProductDescriptionProps } from './product-description.types';
import { cn } from '@/shared/lib/utils';

export const ProductDescription = ({
  description,
  className,
  ...props
}: ProductDescriptionProps) => {
  return (
    <section className={cn('card', className)} {...props}>
      <h2 className="text-center text-xl font-semibold">Описание</h2>
      {description ? (
        <p className="text-muted text-sm">{description}</p>
      ) : (
        <Skeleton className="h-20 w-full" />
      )}
    </section>
  );
};
