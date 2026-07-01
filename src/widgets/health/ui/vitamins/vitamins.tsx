import { cn } from '@/shared/lib/utils';
import type { VitaminsProps } from './vitamins.types';
import { DraggableCarousel } from '@/shared/ui';
import {
  Gauge,
  GaugeIndicator,
  GaugeRange,
  GaugeTrack,
  GaugeValueText,
  Skeleton,
} from '@/shared/ui/kit';

export const Vitamins = ({ items, className, ...props }: VitaminsProps) => {
  return (
    <section className={cn('card', className)} {...props}>
      <h2 className="text-center text-xl font-semibold">Витамины</h2>
      <DraggableCarousel
        items={items}
        carouselItemClassName="basis-15.5"
        renderItem={({ name, value }, index) => (
          <Gauge
            key={index}
            value={value}
            size={62}
            thickness={5}
            min={0}
            max={1}>
            <GaugeIndicator>
              <GaugeTrack />
              <GaugeRange />
            </GaugeIndicator>
            <GaugeValueText className="text-xl">{name}</GaugeValueText>
          </Gauge>
        )}
        fallbackItem={<Skeleton className="size-15.5 rounded-full" />}
      />
    </section>
  );
};
