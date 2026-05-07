import { cn } from '@/shared/lib/utils';
import type { ProductStatsProps } from './product-stats.types';
import { PRODUCT_UNIT_SETTINGS } from '@/entities/product';
import {
  Gauge,
  GaugeIndicator,
  GaugeRange,
  GaugeTrack,
  GaugeValueText,
  Skeleton,
  GaugeLabel,
} from '@/shared/ui/kit';

import { GradientCard } from '@/shared/ui';

const MOCK_CARDS = [
  {
    title: 'Лучше всего есть:',
    items: ['на завтрак', 'после тренировки'],
  },
  {
    title: 'Не содержит:',
    items: ['?', '?'],
  },
];

export const ProductStats = ({
  unit,
  hazardRate,
  fats,
  proteins,
  carbohydrates,
  className,
  ...props
}: ProductStatsProps) => {
  let nutrition;
  if (
    proteins !== undefined &&
    fats !== undefined &&
    carbohydrates !== undefined
  ) {
    nutrition = [
      { label: 'Белки', value: proteins },
      { label: 'Жиры', value: fats },
      { label: 'Углеводы', value: carbohydrates },
    ];
  }

  return (
    <section className={cn('card', className)} {...props}>
      <h2 className="text-center text-xl font-semibold">
        {unit ? (
          `Пищевая ценность ${PRODUCT_UNIT_SETTINGS[unit].NUTRITION_LABEL}`
        ) : (
          <Skeleton className="h-7 w-full" />
        )}
      </h2>
      <div className="flex items-center gap-5">
        <div className="w-[130px] shrink-0">
          <Gauge
            value={hazardRate}
            invert
            size={130}
            thickness={10}
            min={0}
            max={1}>
            <GaugeIndicator>
              <GaugeTrack />
              <GaugeRange />
            </GaugeIndicator>
            <GaugeValueText>{hazardRate?.toFixed(2)}</GaugeValueText>
            <GaugeLabel>Средняя вредность&nbsp;еды</GaugeLabel>
          </Gauge>
        </div>
        <div className="flex w-full grow flex-col justify-between gap-3">
          {MOCK_CARDS.map(({ items, title }) => (
            <div
              key={title}
              className="bg-accent-background rounded-xl px-4 py-2 shadow-md">
              <h3 className="font-semibold">{title}</h3>
              <ul className="mt-1 ml-4 flex list-disc flex-col gap-1">
                {items.map((item, index) => (
                  <li key={index} className="text-muted text-sm font-semibold">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {nutrition
          ? nutrition.map(({ value, label }) => (
              <GradientCard key={label} borderWidth={2}>
                <span className="text-primary font-bold">
                  {value.toFixed(1)} г
                </span>
                <span className="text-muted text-sm font-semibold">
                  {label}
                </span>
              </GradientCard>
            ))
          : Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-19 w-full" />
            ))}
      </div>
    </section>
  );
};
