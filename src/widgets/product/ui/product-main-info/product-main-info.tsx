import { Skeleton } from '@/shared/ui/kit';
import { cn } from '@/shared/lib/utils';
import { PRODUCT_UNIT_SETTINGS } from '@/entities/product';
import type { ProductMainInfoProps } from './product-main-info.types';

export const ProductMainInfo = ({
  name,
  calories,
  unit,
  isExcluded,
  className,
  ...props
}: ProductMainInfoProps) => {
  return (
    <div
      className={cn('mb-2.5 flex flex-col items-center gap-2', className)}
      {...props}>
      {name && unit && calories !== undefined ? (
        <>
          <h1 className="text-center text-[40px] leading-[1.05] font-black">
            {name}
          </h1>
          <p className="text-muted text-center text-2xl leading-[1.33]">
            {calories} ккал {PRODUCT_UNIT_SETTINGS[unit].NUTRITION_LABEL}
          </p>
          <p
            className={cn('text-center text-2xl leading-[1.2] font-semibold', {
              'text-primary': !isExcluded,
              'text-accent-destructive': isExcluded,
            })}>
            {isExcluded ? 'Исключен из рациона' : 'Подходит под ваш рацион'}
          </p>
        </>
      ) : (
        <>
          <Skeleton className="h-10.5 w-3/4" />
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-6 w-3/4" />
        </>
      )}
    </div>
  );
};
