import type { ReactNode } from 'react';
import type { Carousel } from '../kit/carousel';

type CarouselProps = React.ComponentProps<typeof Carousel>;

export type DraggableCarouselProps<T> = Omit<CarouselProps, 'children'> & {
  items?: T[] | null;
  renderItem: (item: T, index: number) => ReactNode;
  fallbackItem?: ReactNode;
  fallbackCount?: number;
  carouselItemClassName?: string;
  carouselContentClassName?: string;
};
