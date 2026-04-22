import { NoData } from '@/shared/ui';
import type { RegisterExcludedProductsStepProps } from './register-excluded-products-step.types';
import { ExcludeProductCard } from '@/entities/product';
import { Skeleton } from '@/shared/ui/kit';
import { cn } from '@/shared/lib/utils';
import { Controller, useFormContext } from 'react-hook-form';
import type { RegisterInput } from '../../../api';

const Skeletons = Array.from({ length: 4 }).map((_, index) => (
  <Skeleton key={index} className="h-16 w-full rounded-full opacity-10" />
));

export const RegisterExcludedProductsStep = ({
  products,
  isLoading,
  className,
}: RegisterExcludedProductsStepProps) => {
  const { control } = useFormContext<RegisterInput>();

  if (products && products.length === 0) {
    return <NoData description="Ничего не найдено" />;
  }

  return (
    <Controller<RegisterInput>
      name="excludedProducts"
      control={control}
      render={({ field }) => {
        const selectedItems = (field.value || []) as {
          id: string;
          reason: number;
        }[];

        return (
          <ul className={cn('flex flex-col gap-5', className)}>
            {products && !isLoading
              ? products.map((product) => {
                  const isSelected =
                    selectedItems.findIndex(({ id }) => id === product.id) !==
                    -1;

                  return (
                    <li key={product.id}>
                      <ExcludeProductCard
                        product={product}
                        selected={isSelected}
                        onAdd={(reason) => {
                          if (!isSelected)
                            field.onChange([
                              ...selectedItems,
                              { id: product.id, reason },
                            ]);
                        }}
                        onDelete={() => {
                          if (isSelected) {
                            field.onChange(
                              selectedItems.filter(
                                ({ id }) => id !== product.id
                              )
                            );
                          }
                        }}
                      />
                    </li>
                  );
                })
              : Skeletons}
          </ul>
        );
      }}
    />
  );
};
