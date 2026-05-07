import { cn } from '@/shared/lib/utils';
import type { ProductBenefitsProps } from './product-benefits.types';
import { Skeleton } from '@/shared/ui/kit';
import { ExpandableCard } from '@/shared/ui';

export const ProductBenefits = ({
  benefits,
  className,
  ...props
}: ProductBenefitsProps) => {
  return (
    <section className={cn('flex flex-col gap-4', className)} {...props}>
      <h2 className="text-xl font-semibold">Полезные свойства</h2>
      <ul className="flex flex-col gap-3">
        {benefits
          ? benefits.map(({ description, title }) => (
              <li key={title}>
                <ExpandableCard title={title} description={description} />
              </li>
            ))
          : Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-15 w-full" />
            ))}
      </ul>
    </section>
  );
};
