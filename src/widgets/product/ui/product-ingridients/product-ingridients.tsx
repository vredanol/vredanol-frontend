import { cn } from '@/shared/lib/utils';
import type { ProductIngridientsProps } from './product-ingridients.types';
import { Skeleton } from '@/shared/ui/kit';
import { List } from '@/shared/ui';

export const ProductIngridients = ({
  ingridients,
  className,
  ...props
}: ProductIngridientsProps) => {
  return (
    <section className={cn('flex flex-col gap-4', className)} {...props}>
      <h2 className="text-xl font-semibold">Состав</h2>
      <List
        items={ingridients}
        className="gap-3"
        skeletonCount={8}
        emptyProps={{ title: 'Состав не найден' }}
        renderItem={(ingridient) => (
          <div className="card font-semibold">{ingridient}</div>
        )}
        renderSkeleton={() => <Skeleton className="h-18 w-full" />}
      />
    </section>
  );
};
