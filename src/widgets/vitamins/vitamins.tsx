import { cn } from '@/shared/lib/utils';
import type { VitaminsProps } from './vitamins.types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  Gauge,
  GaugeIndicator,
  GaugeRange,
  GaugeTrack,
  GaugeValueText,
  Skeleton,
} from '@/shared/ui/kit';

export const Vitamins = ({ items, className, ...props }: VitaminsProps) => {
  return (
    <section className={cn('card p-5!', className)} {...props}>
      <h2 className="text-center text-xl font-semibold">Витамины</h2>
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}>
        <CarouselContent className="gap-5">
          {items
            ? items.map(({ name, value }, index) => (
                <CarouselItem key={index} className="size-15.5 basis-15.5">
                  <Gauge value={value} size={62} thickness={5}>
                    <GaugeIndicator>
                      <GaugeTrack />
                      <GaugeRange min={0} max={100} />
                    </GaugeIndicator>
                    <GaugeValueText className="text-xl">{name}</GaugeValueText>
                  </Gauge>
                </CarouselItem>
              ))
            : Array.from({ length: 5 }).map((_, i) => (
                <CarouselItem key={i} className="basis-15.5">
                  <Skeleton className="size-15 rounded-full" />
                </CarouselItem>
              ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};
