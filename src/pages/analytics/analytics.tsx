import {
  DraggableCarousel,
  GeneralLayout,
  TabItem,
  TabItems,
} from '@/shared/ui';
import { HealthTips } from '@/widgets/health';
import { NavBar } from '@/widgets/nav-bar';
import { getRouteApi } from '@tanstack/react-router';
import {
  AverageStats,
  FriendsRations,
  AnalyticsProductsHistory,
  useAnalytics,
} from '@/widgets/analytics';
import { Plus } from 'lucide-react';
import { DatePickerWithRange, Skeleton } from '@/shared/ui/kit';
import { DayNutritionsCard } from '@/features/analytics';

const routeApi = getRouteApi('/_protected/analytics');

export const Analytics = () => {
  const navigate = routeApi.useNavigate();
  const {
    tab,
    fromDate,
    toDate,
    weekDayDate,
    weekDaysMetrics,
    averageMetrics,
  } = useAnalytics();

  const currentMonthLabel = `Текущий месяц (${Intl.DateTimeFormat('ru', {
    month: 'long',
  }).format(new Date())})`;

  const rangeLabel = () => {
    if (!fromDate || !toDate) return '';

    const formatter = Intl.DateTimeFormat('ru', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
    });

    return `${formatter.format(new Date(fromDate))} - ${formatter.format(new Date(toDate))}`;
  };

  return (
    <GeneralLayout
      contentCn="px-0"
      footer={<NavBar />}
      header={<h1 className="title">Аналитика</h1>}>
      <TabItems
        className="mb-7 flex-wrap justify-between gap-2 px-4"
        items={[
          { key: 'day', label: 'День' },
          { key: 'week', label: 'Неделя' },
          { key: 'month', label: 'Месяц' },
        ]}
        activeTabKey={tab || ''}
        onTabChange={(key) =>
          navigate({
            search: (prev) => ({
              tab: prev.tab === key ? undefined : key,
            }),
          })
        }>
        <DatePickerWithRange
          onSelectDate={(range) =>
            navigate({
              search: range
                ? {
                    tab: 'custom',
                    fromDate: range.from?.toISOString(),
                    toDate: range.to?.toISOString(),
                  }
                : {},
            })
          }>
          <TabItem isActive={tab === 'custom'}>
            <Plus className="size-4 stroke-3" />
          </TabItem>
        </DatePickerWithRange>
        {(fromDate || toDate) && (
          <TabItem
            isActive
            onClick={() =>
              navigate({
                search: {},
              })
            }>
            {rangeLabel()}
          </TabItem>
        )}
        {tab === 'month' && (
          <TabItem
            isActive
            onClick={() =>
              navigate({
                search: {},
              })
            }>
            {currentMonthLabel}
          </TabItem>
        )}
      </TabItems>
      {tab === 'week' && (
        <DraggableCarousel
          carouselContentClassName="px-4 pb-5"
          items={weekDaysMetrics}
          renderItem={(item) => (
            <DayNutritionsCard
              isActive={weekDayDate === item.date}
              size="none"
              date={item.date}
              nutritions={item.nutritions}
              onClick={() =>
                navigate({
                  search: (prev) => ({
                    tab: 'week',
                    weekDayDate:
                      prev.weekDayDate === item.date ? undefined : item.date,
                  }),
                })
              }
            />
          )}
          fallbackItem={<Skeleton className="h-22 w-32" />}
          fallbackCount={7}
        />
      )}

      <div className="flex flex-col gap-5 px-4">
        <AverageStats
          date={tab === 'day' ? new Date().toISOString() : weekDayDate}
          hazardRate={averageMetrics?.hazardRate}
          calories={averageMetrics?.calories}
        />
        {tab && <AnalyticsProductsHistory />}
        <HealthTips />
        {!tab && <FriendsRations />}
      </div>
    </GeneralLayout>
  );
};
