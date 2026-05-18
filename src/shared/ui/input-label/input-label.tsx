import styles from './input-label.module.css';
import type { InputLabelProps } from './input-label.types';
import { Calendar, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Input } from '../kit';
import { cn } from '../../lib/utils';

export const InputLabel = ({
  label,
  unit,
  type,
  disabled,
  onlyNumbers,
  bgCn,
  ...props
}: InputLabelProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const isDateType = type === 'date';
  const isPasswordType = type === 'password';
  let currentType = type;
  if (isPasswordType) {
    currentType = showPassword ? 'text' : 'password';
  }

  return (
    <label className={cn(styles.wrapper, bgCn, disabled && styles.disabled)}>
      {label && <span className={cn(styles.eraserLabel, bgCn)}>{label}</span>}
      <Input
        type={currentType}
        disabled={disabled}
        inputMode={onlyNumbers ? 'numeric' : undefined}
        pattern={onlyNumbers ? '[0-9]*' : undefined}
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
      {isDateType && <Calendar className={styles.calendar} />}
    </label>
  );
};
