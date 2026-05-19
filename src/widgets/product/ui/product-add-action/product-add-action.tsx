import type {
  AddProductFormValues,
  ProductAddActionProps,
} from './product-add-action.types';
import { Tableware } from '@/shared/assets/svg';
import { Button, Separator, toast } from '@/shared/ui/kit';
import { useState } from 'react';
import { PRODUCT_UNIT_SETTINGS } from '@/entities/product';
import { Counter, FeedbackDialog, InputTime, RHFInput } from '@/shared/ui';
import {
  useAddProductsHistoryMutation,
  type AddProductsHistoryRequest,
} from '@/features/history';
import { cn } from '@/shared/lib/utils';
import { format } from 'date-fns';
import { useActionDialog } from '@/shared/hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { addProductSchema } from './product-add-action.const';

export const ProductAddAction = ({
  scanId,
  product,
  className,
  ...props
}: ProductAddActionProps) => {
  const { unit, id } = product;
  console.log(product);

  const unitSettings = PRODUCT_UNIT_SETTINGS[unit];
  const [count, setCount] = useState<number>(unitSettings.COUNTER_STEP);
  const { mutateAsync: addMutateAsync, isPending: isAddPending } =
    useAddProductsHistoryMutation();
  const { isOpen, showResult, onOpenChange, onSuccess } = useActionDialog();
  const methods = useForm<AddProductFormValues>({
    resolver: zodResolver(addProductSchema),
    mode: 'onChange',
    defaultValues: {
      dateKey: format(new Date(), 'yyyy-MM-dd'),
      time: format(new Date(), 'HH:mm'),
    },
  });
  const { control, handleSubmit } = methods;

  const onSubmit = async (data: AddProductFormValues) => {
    if (isAddDisabled) {
      return;
    }

    const consumedAt = new Date(data.dateKey);
    const [hours, minutes] = data.time.split(':').map(Number);
    consumedAt.setHours(hours, minutes, 0, 0);

    const payload: AddProductsHistoryRequest = [
      {
        consumedAt: consumedAt.toISOString(),
        productId: id,
        value: count,
        scanId: scanId,
      },
    ];

    try {
      await addMutateAsync(payload);
      onSuccess();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при добавлении'
      );
    }
  };

  const isAddDisabled = count === 0;

  return (
    <div className={cn('flex gap-2', className)} {...props}>
      <FormProvider {...methods}>
        <FeedbackDialog
          open={isOpen}
          onOpenChange={onOpenChange}
          showResult={showResult}
          variant="primary"
          trigger={
            <Button className="grow" disabled={isAddDisabled}>
              <Tableware className="size-6" />
              Добавить
            </Button>
          }
          title={
            <>
              Вы действительно хотите <br />
              добавить этот продукт
              <br />в <span className="text-primary">сегодняшний рацион</span>?
            </>
          }
          description="Добавление продукта"
          successMessage={
            <>
              Продукт добавлен
              <br />в ваш рацион!
            </>
          }
          successIcon={<Tableware className="size-7" />}
          footer={
            <Button
              onClick={handleSubmit(onSubmit)}
              disabled={isAddDisabled}
              loading={isAddPending}
              variant="primary"
              className="w-full text-base">
              <Tableware className="size-6" /> Добавить в историю
            </Button>
          }>
          <RHFInput<AddProductFormValues>
            name="dateKey"
            label="Дата"
            disabled={isAddPending}
            type="date"
          />
          <label className="text-primary mt-2 block w-fit text-base font-semibold">
            Время
            <Controller<AddProductFormValues>
              control={control}
              name="time"
              render={({ field }) => (
                <InputTime
                  disabled={isAddPending}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
          </label>
        </FeedbackDialog>
      </FormProvider>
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
  );
};
