// import styles from './product-risks.module.css';
import { cn } from '@/shared/lib/utils';
import type { ProductRisksProps } from './product-risks.types';
import { Skeleton } from '@/shared/ui/kit';
import { CircleAlert } from 'lucide-react';

export const ProductRisks = ({
  risks,
  className,
  ...props
}: ProductRisksProps) => {
  return (
    <section className={cn('flex flex-col gap-4', className)} {...props}>
      <h2 className="text-xl font-semibold">Возможные риски</h2>
      <ul className="flex flex-col gap-3">
        {risks
          ? risks.map((risk) => (
              <li key={risk} className="card">
                <div className="flex items-center gap-7">
                  <CircleAlert className="text-accent-destructive size-10" />
                  <p className="text-sm">{risk}</p>
                </div>
              </li>
            ))
          : Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
      </ul>
    </section>
  );
};
