import { cn } from '@/shared/lib/utils';
import type { ProductBenefitsProps } from './product-benefits.types';
import { Skeleton } from '@/shared/ui/kit';
import { ExpandableCard, List } from '@/shared/ui';

export const ProductBenefits = ({
  benefits,
  className,
  ...props
}: ProductBenefitsProps) => {
  return (
    <section className={cn('flex flex-col gap-4', className)} {...props}>
      <h2 className="text-xl font-semibold">Полезные свойства</h2>
      <List
        items={benefits}
        className="gap-3"
        skeletonCount={4}
        emptyProps={{ title: 'Полезные свойства не найдены' }}
        renderItem={({ description, title }) => (
          <ExpandableCard title={title} description={description} />
        )}
        renderSkeleton={() => <Skeleton className="h-15 w-full" />}
      />
    </section>
  );
};
