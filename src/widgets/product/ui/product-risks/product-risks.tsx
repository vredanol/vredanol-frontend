// import styles from './product-risks.module.css';
import { cn } from '@/shared/lib/utils';
import type { ProductRisksProps } from './product-risks.types';
import { Skeleton } from '@/shared/ui/kit';
import { CircleAlert } from 'lucide-react';
import { List } from '@/shared/ui';

export const ProductRisks = ({
  risks,
  className,
  ...props
}: ProductRisksProps) => {
  return (
    <section className={cn('flex flex-col gap-4', className)} {...props}>
      <h2 className="text-xl font-semibold">Возможные риски</h2>
      <List
        items={risks}
        className="gap-3"
        skeletonCount={2}
        emptyProps={{ title: 'Риски не обнаружены' }}
        renderItem={(risk) => (
          <div className="card">
            <div className="flex items-center gap-7">
              <CircleAlert className="text-accent-destructive size-10" />
              <p className="text-sm">{risk}</p>
            </div>
          </div>
        )}
        renderSkeleton={() => <Skeleton className="h-14 w-full" />}
      />
    </section>
  );
};
