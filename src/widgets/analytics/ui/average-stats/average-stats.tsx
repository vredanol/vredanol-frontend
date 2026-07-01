import { cn } from '@/shared/lib/utils';
import type { AverageStatsProps } from './average-stats.types';
import {
  GaugeIndicator,
  GaugeTrack,
  GaugeRange,
  GaugeValueText,
  Gauge,
  GaugeLabel,
} from '@/shared/ui/kit';
import { useMeQuery } from '@/entities/user';

export const AverageStats = ({
  date,
  hazardRate,
  calories,
  className,
  ...props
}: AverageStatsProps) => {
  const { data: me } = useMeQuery();

  const caloriesRate =
    me?.caloriesNorm && calories !== null && calories / me.caloriesNorm;

  const formattedDate =
    date &&
    Intl.DateTimeFormat('ru', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
    }).format(new Date(date));

  const labelWithDate = formattedDate && `Статистика дня (${formattedDate})`;

  return (
    <section
      className={cn('card rounded-t-[30px]! px-7! pb-6!', className)}
      {...props}>
      <h2 className="text-center text-xl font-semibold">
        {labelWithDate || 'Общая статистика'}
      </h2>
      <div className="flex items-center justify-center gap-5">
        <div className="w-[130px]">
          <Gauge
            value={hazardRate}
            size={100}
            invert
            thickness={8}
            min={0}
            max={5}>
            <GaugeIndicator>
              <GaugeTrack />
              <GaugeRange />
            </GaugeIndicator>
            <GaugeValueText>{hazardRate?.toFixed(2)}</GaugeValueText>
            <GaugeLabel className="text-sm">
              Средняя вредность&nbsp;еды
            </GaugeLabel>
          </Gauge>
        </div>
        <div className="w-[130px]">
          <Gauge
            value={caloriesRate}
            size={100}
            thickness={8}
            min={0}
            max={1}
            badThreshold={0.75}
            goodThreshold={0.88}
            aboveBad>
            <GaugeIndicator>
              <GaugeTrack />
              <GaugeRange />
            </GaugeIndicator>
            <GaugeValueText>
              {caloriesRate && caloriesRate.toFixed(2)}
            </GaugeValueText>
            <GaugeLabel className="text-sm">
              Средний&nbsp;каллораж питания
            </GaugeLabel>
          </Gauge>
        </div>
      </div>
    </section>
  );
};
