import * as React from 'react';
import { Slider as SliderPrimitive } from 'radix-ui';

import { cn } from '@/shared/lib/utils/index';

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 3,
  withMarks,
  step = 1,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  withMarks?: boolean; // should be contorlled
}) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  );

  const marksCount = Math.floor((max - min) / step) + 1;

  const safeValue = value?.[0] || 0;

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        'relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-horizontal:py-7 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col data-vertical:px-4',
        className
      )}
      {...props}>
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative grow overflow-hidden rounded-full bg-[#e2e2e2] data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1">
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="bg-primary absolute select-none data-horizontal:h-full data-vertical:w-full"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="border-background bg-primary focus-visible:ring-ring/50 relative z-1 block size-6 shrink-0 cursor-pointer rounded-full border-2 transition-[color,box-shadow] select-none after:absolute after:-inset-2 after:z-1 focus-visible:ring-3 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
        />
      ))}

      {withMarks && (
        <div className="pointer-events-none absolute top-1/2 left-0 flex w-full -translate-y-1/2 justify-between">
          {Array.from({ length: marksCount }).map((_, index) => (
            <div
              key={index}
              className={cn(
                'pointer-events-none size-3.5 shrink-0 rounded-full bg-[#bbb] select-none',
                {
                  'bg-primary': index * step + min <= safeValue,
                  'opacity-0': index === safeValue,
                }
              )}
            />
          ))}
        </div>
      )}
    </SliderPrimitive.Root>
  );
}

export { Slider };
