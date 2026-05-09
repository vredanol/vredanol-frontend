import { Tableware } from '@/shared/assets/svg';
import type { ProductActionsProps } from './product-actions.types';
import { Button, Separator, toast } from '@/shared/ui/kit';
import { useState } from 'react';
import { PRODUCT_UNIT_SETTINGS } from '@/entities/product';
import { ExcludeProductDialog } from '@/features/excluded-products';
import { Counter } from '@/shared/ui';
import {
  useAddProductsHistoryMutation,
  type AddProductsHistoryRequest,
} from '@/features/history';
import { getRouteApi } from '@tanstack/react-router';
import { cn } from '@/shared/lib/utils';

const routeApi = getRouteApi('/_protected/products/$productId');

export const ProductActions = ({
  product,
  className,
  ...props
}: ProductActionsProps) => {
  const { scanId } = routeApi.useSearch();
  const { unit, isExcluded, id } = product;
  const unitSettings = PRODUCT_UNIT_SETTINGS[unit];
  const [count, setCount] = useState<number>(unitSettings.COUNTER_STEP);

  const { mutateAsync: addMutateAsync, isPending: isAddPending } =
    useAddProductsHistoryMutation();

  const handleAdd = async () => {
    if (isAddDisabled) {
      return;
    }

    const payload: AddProductsHistoryRequest = [
      {
        consumedAt: new Date().toISOString(),
        productId: id,
        value: count,
        scanId: scanId,
      },
    ];

    try {
      await addMutateAsync(payload);
      toast.success('Продукты были успешно добавлены!');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при добавлении'
      );
    }
  };

  const isAddDisabled = count === 0;

  return (
    <div className="flex flex-col gap-2" {...props}>
      <div className="flex gap-2">
        <Button
          onClick={handleAdd}
          disabled={isAddDisabled}
          loading={isAddPending}
          className="grow">
          <Tableware className="size-6" />
          Добавить
        </Button>
        <Counter
          disabled={isAddPending}
          className={cn('border-primary rounded-lg border p-2.5', {
            'opacity-50': isAddPending,
          })}
          step={unitSettings.COUNTER_STEP}
          value={count}
          onValueChange={setCount}
          max={unitSettings.COUNTER_MAX}
          min={unitSettings.COUNTER_MIN}>
          <Counter.Decrement variant="ghost" className="opacity-100!" />
          <Separator orientation="vertical" className="bg-primary" />
          <Counter.Label className="text-primary font-semibold">
            <Counter.Input />
            <span>{unitSettings.LABEL}</span>
          </Counter.Label>
          <Separator orientation="vertical" className="bg-primary" />
          <Counter.Increment variant="ghost" className="opacity-100!" />
        </Counter>
      </div>
      {!isExcluded && <ExcludeProductDialog product={product} />}
    </div>
  );
};
