import { TabItem, TabItems } from '@/shared/ui';
import { DatePickerWithRange } from '@/shared/ui/kit';
import { Plus } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { useAnalytics } from '../../hooks';
import { getRouteApi } from '@tanstack/react-router';
import React from 'react';
import { format } from 'date-fns';

const routeApi = getRouteApi('/_protected/analytics/');

export interface AnalyticsTabsProps extends Omit<
  React.ComponentProps<typeof TabItems>,
  'items' | 'activeTabKey' | 'onTabChange'
> {}

export const AnalyticsTabs = ({ className, ...props }: AnalyticsTabsProps) => {
  const navigate = routeApi.useNavigate();
  const { tab, customFromKey, customToKey } = useAnalytics();

  const currentMonthLabel = (
    <span>
      Текущий месяц{' '}
      <span className="capitalize">
        (
        {Intl.DateTimeFormat('ru', {
          month: 'long',
        }).format(new Date())}
        )
      </span>
    </span>
  );

  const rangeLabel = () => {
    if (!customFromKey || !customToKey) return '';

    const formatter = Intl.DateTimeFormat('ru', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
    });

    return `${formatter.format(new Date(customFromKey))} - ${formatter.format(new Date(customToKey))}`;
  };

  return (
    <TabItems
      className={cn('flex-wrap justify-between gap-2 px-4', className)}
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
          replace: true,
        })
      }
      {...props}>
      <DatePickerWithRange
        onSelectDate={(range) =>
          navigate({
            search: range
              ? {
                  tab: 'custom',
                  customFromKey: range.from && format(range.from, 'yyyy-MM-dd'),
                  customToKey: range.to && format(range.to, 'yyyy-MM-dd'),
                }
              : {},
            replace: true,
          })
        }>
        <TabItem isActive={tab === 'custom'}>
          <Plus className="size-4 stroke-3" />
        </TabItem>
      </DatePickerWithRange>
      {tab === 'custom' && (customFromKey || customToKey) && (
        <TabItem isActive onClick={() => navigate({ replace: true })}>
          {rangeLabel()}
        </TabItem>
      )}
      {tab === 'month' && (
        <TabItem isActive onClick={() => navigate({ replace: true })}>
          {currentMonthLabel}
        </TabItem>
      )}
    </TabItems>
  );
};
