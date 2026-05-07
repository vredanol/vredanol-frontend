import { Tableware } from '@/shared/assets/svg';
import type { ProductActionsProps } from './product-actions.types';
import { Button } from '@/shared/ui/kit';
import { useState } from 'react';
import { PRODUCT_UNIT_SETTINGS } from '@/entities/product';
import { ExcludeProductDialog } from '@/features/excluded-products';

export const ProductActions = ({
  product,
  className,
  ...props
}: ProductActionsProps) => {
  const unitSettings = PRODUCT_UNIT_SETTINGS[product.unit];
  const [count, setCount] = useState<number>(unitSettings.COUNTER_STEP);

  return (
    <div className="flex flex-col gap-2" {...props}>
      <div className="flex gap-4">
        <Button disabled={count === 0} className="grow">
          <Tableware className="size-6" />
          Добавить
        </Button>
        {'counter'}
      </div>
      {!product.isExcluded && <ExcludeProductDialog product={product} />}
    </div>
  );
};
