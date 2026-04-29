import * as React from 'react';
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from 'embla-carousel-react';
import { cn } from '../../lib/utils';
import { Button } from './button';
import { throttle } from 'lodash-es';
import { ArrowRight } from 'lucide-react';

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: 'horizontal' | 'vertical';
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error('useCarousel must be used within a <Carousel />');
  }

  return context;
}

function Carousel({
  orientation = 'horizontal',
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === 'horizontal' ? 'x' : 'y',
    },
    plugins
  );
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on('reInit', onSelect);
    api.on('select', onSelect);

    return () => {
      api?.off('select', onSelect);
    };
  }, [api, onSelect]);

  // mouse scroll
  const onWheel = React.useMemo(
    () =>
      throttle((event: WheelEvent) => {
        if (!api) return;
        if (orientation === 'horizontal') {
          const isHorizontalScroll =
            Math.abs(event.deltaX) > Math.abs(event.deltaY);

          if (event.shiftKey || isHorizontalScroll) {
            event.preventDefault();

            const delta = event.deltaX || event.deltaY;

            if (delta > 0) {
              api.scrollNext();
            } else if (delta < 0) {
              api.scrollPrev();
            }
          }
        }
      }, 70),
    [api, orientation]
  );

  React.useEffect(() => {
    if (!api) return;

    const node = api.containerNode();
    node.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      node.removeEventListener('wheel', onWheel);
    };
  }, [api, onWheel]);

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation:
          orientation || (opts?.axis === 'y' ? 'vertical' : 'horizontal'),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}>
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn('relative w-full', className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}>
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ className, ...props }: React.ComponentProps<'div'>) {
  const { carouselRef, orientation } = useCarousel();

  return (
    <div
      ref={carouselRef}
      className="cursor-pointer overflow-hidden pr-3"
      data-slot="carousel-content">
      <div
        className={cn(
          'flex',
          orientation === 'horizontal' ? '' : '-mt-4 flex-col',
          className
        )}
        {...props}
      />
    </div>
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        'box-content w-auto min-w-0 shrink-0 grow-0 basis-full pl-0',
        className
      )}
      {...props}
    />
  );
}

type CarouselMoveButtonProps = React.ComponentProps<typeof Button> & {
  direction: 'back' | 'forward';
};

function CarouselMoveButton({
  direction,
  className,
  variant = 'primary',
  size = 'icon',
  ...props
}: CarouselMoveButtonProps) {
  const { scrollPrev, canScrollPrev, scrollNext, canScrollNext } =
    useCarousel();

  const isBack = direction === 'back';

  return (
    <Button
      variant={variant}
      size={size}
      className={cn(
        'bg-white-t10 text-white-t60 hover:bg-red-t10 hover:text-red active:bg-white-t10 active:text-red disabled:bg-white-t10',
        className
      )}
      disabled={isBack ? !canScrollPrev : !canScrollNext}
      onClick={isBack ? scrollPrev : scrollNext}
      data-slot={isBack ? 'carousel-previous' : 'carousel-next'}
      {...props}>
      <ArrowRight
        name="arrowRightSmall"
        className={cn({ 'rotate-180': isBack })}
      />
      <span className="sr-only">
        {isBack ? 'Предыдущий' : 'Следующий'}&nbsp;слайд
      </span>
    </Button>
  );
}

const CarouselMoveButtons = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('mt-4 flex items-center justify-between gap-4', className)}
    {...props}>
    <CarouselMoveButton direction="back" />
    <CarouselMoveButton direction="forward" />
  </div>
);

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselMoveButton,
  CarouselMoveButtons,
};
