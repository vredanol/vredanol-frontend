import type { RHFInputOTPProps } from './rhf-input-otp.types';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../kit';

export const RHFInputOTP = <T extends FieldValues>({
  name,
  maxLength,
}: RHFInputOTPProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <InputOTP {...field} maxLength={maxLength}>
          {Array.from({ length: maxLength }).map((_, idx) => (
            <InputOTPGroup key={idx}>
              <InputOTPSlot index={idx} />
            </InputOTPGroup>
          ))}
        </InputOTP>
      )}
    />
  );
};
