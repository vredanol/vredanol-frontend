import type { RHFInputProps } from './rhf-input.types';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import { Input } from '../kit';
import { cn } from '../../lib/utils';
import styles from './rhf-input.module.css';

export const RHFInput = <T extends FieldValues>({
  name,
  label,
  unit,
  type,
  disabled,
  onlyNumbers,
  ...props
}: RHFInputProps<T>) => {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordType = type === 'password';
  let currentType = type;
  if (isPasswordType) {
    currentType = showPassword ? 'text' : 'password';
  }

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <label
          className={cn(styles.wrapper, disabled && styles.disabled)}
          aria-invalid={Boolean(fieldState.error)}>
          {label && <span className={styles.eraserLabel}>{label}</span>}
          <Input
            {...field}
            type={currentType}
            disabled={disabled}
            aria-invalid={Boolean(fieldState.error)}
            inputMode={onlyNumbers ? 'numeric' : undefined}
            pattern={onlyNumbers ? '[0-9]*' : undefined}
            onChange={(event) => {
              console.log(event.target.value);
              if (onlyNumbers) {
                const cleanValue = event.target.value.replace(/\D/g, '');
                const numberValue = cleanValue === '' ? '' : Number(cleanValue);
                field.onChange(numberValue);
              } else {
                field.onChange(event);
              }
            }}
            value={field.value ?? ''}
            className={cn(isPasswordType && styles.inputPassword)}
            {...props}
          />
          {unit && <span className={styles.unit}>{unit}</span>}
          {isPasswordType && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className={styles.passwordToggleButton}
              title={showPassword ? 'Скрыть пароль' : 'Показать пароль'}>
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          )}
        </label>
      )}
    />
  );
};
