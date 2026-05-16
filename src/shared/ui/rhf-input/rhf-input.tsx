import { InputLabel } from '../input-label';
import type { RHFInputProps } from './rhf-input.types';

import { Controller, useFormContext, type FieldValues } from 'react-hook-form';

export const RHFInput = <T extends FieldValues>({
  name,
  onlyNumbers,
  ...props
}: RHFInputProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <InputLabel
          {...field}
          aria-invalid={Boolean(fieldState.error)}
          value={field.value ?? ''}
          onChange={(event) => {
            if (onlyNumbers) {
              const cleanValue = event.target.value.replace(/\D/g, '');
              const numberValue = cleanValue === '' ? '' : Number(cleanValue);
              field.onChange(numberValue);
            } else {
              field.onChange(event);
            }
          }}
          {...props}
        />
      )}
    />
  );
};
