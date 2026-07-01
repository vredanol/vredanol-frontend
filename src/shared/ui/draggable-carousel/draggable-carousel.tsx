import { Carousel, CarouselContent, CarouselItem } from '../kit/carousel';
import { cn } from '../../lib/utils';
import type { DraggableCarouselProps } from './draggable-carousel.types';

export const DraggableCarousel = <T,>({
  items,
  renderItem,
  fallbackItem,
  fallbackCount = 5,
  carouselItemClassName,
  carouselContentClassName,
  className,
  opts,
  ...props
}: DraggableCarouselProps<T>) => {
  return (
    <Carousel
      opts={{
        align: 'start',
        dragFree: true,
        ...opts,
      }}
      className={className}
      {...props}>
      <CarouselContent className={cn('gap-5', carouselContentClassName)}>
        {items
          ? items.map((item, index) => (
              <CarouselItem
                key={index}
                className={cn('basis-auto', carouselItemClassName)}>
                {renderItem(item, index)}
              </CarouselItem>
            ))
          : Array.from({ length: fallbackCount }).map((_, i) => (
              <CarouselItem
                key={i}
                className={cn('basis-auto', carouselItemClassName)}>
                {fallbackItem}
              </CarouselItem>
            ))}
      </CarouselContent>
    </Carousel>
  );
};
