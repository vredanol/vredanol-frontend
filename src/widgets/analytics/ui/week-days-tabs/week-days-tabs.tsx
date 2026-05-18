import { DraggableCarousel } from '@/shared/ui';
import { Skeleton } from '@/shared/ui/kit';
import { DayNutritionsCard } from '@/features/analytics';
import { useAnalytics } from '../../hooks';
import { getRouteApi } from '@tanstack/react-router';

const routeApi = getRouteApi('/_protected/analytics/');

export interface WeekDaysTabsProps extends Omit<
  React.ComponentProps<typeof DraggableCarousel>,
  'items' | 'renderItem' | 'fallbackItem' | 'fallbackCount'
> {}

export const WeekDaysTabs = ({
  carouselContentClassName,
  ...props
}: WeekDaysTabsProps) => {
  const navigate = routeApi.useNavigate();
  const { weekDaysMetrics, weekDayDateKey } = useAnalytics();

  return (
    <DraggableCarousel
      carouselContentClassName={carouselContentClassName || 'px-4 pb-5'}
      items={weekDaysMetrics}
      renderItem={(item) => (
        <DayNutritionsCard
          isActive={weekDayDateKey === item.dateKey}
          size="none"
          dateKey={item.dateKey}
          nutritions={item.nutritions}
          onClick={() =>
            navigate({
              search: (prev) => ({
                tab: 'week',
                weekDayDateKey:
                  prev.weekDayDateKey === item.dateKey
                    ? undefined
                    : item.dateKey,
              }),
              replace: true,
            })
          }
        />
      )}
      fallbackItem={<Skeleton className="h-22 w-32" />}
      fallbackCount={7}
      {...props}
    />
  );
};
