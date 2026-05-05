import { Controller, useFormContext } from 'react-hook-form';
import type { RegisterInput } from '@/features/auth';
import { ExcludedProductsList } from '@/features/excluded-products';
import type { RegisterExcludedProductsStepProps } from './register-excluded-products-step.types';

export const RegisterExcludedProductsStep = ({
  products,
  isLoading,
  className,
}: RegisterExcludedProductsStepProps) => {
  const { control } = useFormContext<RegisterInput>();

  return (
    <Controller<RegisterInput>
      name="excludedProducts"
      control={control}
      render={({ field }) => {
        const excludedItems = (field.value || []) as {
          id: number;
          reason: number;
        }[];

        return (
          <ExcludedProductsList
            className={className}
            products={products}
            excludedItems={excludedItems}
            isLoading={isLoading}
            onAdd={(product) => {
              field.onChange([
                ...excludedItems,
                { id: product.id, reason: product.reason },
              ]);
            }}
            onDelete={(product) => {
              field.onChange(
                excludedItems.filter((item) => item.id !== product.id)
              );
            }}
          />
        );
      }}
    />
  );
};
