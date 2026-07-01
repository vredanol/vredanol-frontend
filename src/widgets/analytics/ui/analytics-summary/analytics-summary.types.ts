import type { GetAnalyticsResponse } from '@/features/analytics';

export type AnalyticsSummaryProps = React.HTMLAttributes<HTMLDivElement> & {
  items?: GetAnalyticsResponse['summary'];
};
