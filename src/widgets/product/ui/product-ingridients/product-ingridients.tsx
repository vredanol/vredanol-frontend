import { cn } from '@/shared/lib/utils';
import type { ProductIngridientsProps } from './product-ingridients.types';
import { Skeleton } from '@/shared/ui/kit';

export const ProductIngridients = ({
  ingridients,
  className,
  ...props
}: ProductIngridientsProps) => {
  return (
    <section className={cn('flex flex-col gap-4', className)} {...props}>
      <h2 className="text-xl font-semibold">Состав</h2>
      <ul className="flex flex-col gap-3">
        {ingridients
          ? ingridients.map((ingridient) => (
              <li key={ingridient} className="card p-4 font-semibold">
                {ingridient}
              </li>
            ))
          : Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-18 w-full" />
            ))}
      </ul>
    </section>
  );
};
