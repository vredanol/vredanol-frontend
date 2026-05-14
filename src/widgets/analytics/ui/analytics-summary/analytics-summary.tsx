import type { AnalyticsSummaryProps } from './analytics-summary.types';
import { ExpandableCard, List } from '@/shared/ui';
import { Skeleton } from '@/shared/ui/kit';
import { CircleAlert } from 'lucide-react';

export const AnalyticsSummary = ({
  items,
  className,
  ...props
}: AnalyticsSummaryProps) => {
  return (
    <section {...props} className={className}>
      <h2 className="mb-4 text-xl font-semibold">Краткая сводка по типу еды</h2>
      <List
        items={items}
        emptyProps={{ description: 'Краткая сводка отсутствует' }}
        renderItem={({ title, description }) => (
          <ExpandableCard
            className="card"
            title={title}
            description={description}
            icon={<CircleAlert className="text-destructive size-6" />}
          />
        )}
        renderSkeleton={() => <Skeleton className="h-15 w-full" />}
        skeletonCount={3}
        keyExtractor={({ title }) => title}
      />
    </section>
  );
};
