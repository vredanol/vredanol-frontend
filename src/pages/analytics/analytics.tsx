import { GeneralLayout } from '@/shared/ui';
import { HealthTips, Vitamins } from '@/widgets/health';
import { NavBar } from '@/widgets/nav-bar';
import {
  AverageStats,
  FriendsRations,
  AnalyticsProductsHistory,
  useAnalytics,
  AnalyticsTabs,
  WeekDaysTabs,
  AnalyticsSummary,
} from '@/widgets/analytics';
import { format } from 'date-fns';

export const Analytics = () => {
  const {
    tab,
    weekDayDateKey,
    averageHazardRate,
    averageCalories,
    analyticsDetails,
  } = useAnalytics();

  const showHistory = tab === 'day' || (tab === 'week' && weekDayDateKey);

  return (
    <GeneralLayout
      contentCn="px-0"
      footer={<NavBar />}
      header={<h1 className="title">Аналитика</h1>}>
      <AnalyticsTabs className="mb-7" />
      {tab === 'week' && <WeekDaysTabs />}

      <div className="flex flex-col gap-5 px-4">
        <AverageStats
          date={
            tab === 'day' ? format(new Date(), 'yyyy-MM-dd') : weekDayDateKey
          }
          hazardRate={averageHazardRate}
          calories={averageCalories}
        />
        {showHistory && <AnalyticsProductsHistory />}
        <Vitamins items={analyticsDetails?.vitamins} />
        <AnalyticsSummary items={analyticsDetails?.summary} />
        <HealthTips />
        {!tab && <FriendsRations />}
      </div>
    </GeneralLayout>
  );
};
