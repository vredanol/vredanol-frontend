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
  type,
  disabled,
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
          className={styles.wrapper}
          aria-invalid={Boolean(fieldState.error)}>
          {label && <span className={styles.eraserLabel}>{label}</span>}
          <Input
            {...field}
            type={currentType}
            aria-invalid={Boolean(fieldState.error)}
            value={field.value ?? ''}
            className={cn(isPasswordType && styles.inputPassword)}
            {...props}
          />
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
