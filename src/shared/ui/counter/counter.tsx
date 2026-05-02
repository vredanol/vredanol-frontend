import { Minus, Plus } from 'lucide-react';
import type { CounterProps } from './counter.types';
import { Button } from '../kit';
import { cn } from '../../lib/utils';
import { useEffect, useState } from 'react';

export const Counter = ({
  value,
  onValueChange,
  step = 1,
  min = 0,
  max = 10,
  degreeLabel = '',
  className,
  ...props
}: CounterProps) => {
  const [localValue, setLocalValue] = useState<string | number | ''>(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const increment = () => {
    const newValue = (value || 0) + step;
    handleChange(newValue);
  };

  const decrement = () => {
    const newValue = (value || 0) - step;
    handleChange(newValue);
  };

  const validateValue = (target: number) => {
    return Math.max(Math.min(target, max), min);
  };

  const handleChange = (target: string | number) => {
    const numberValue = Number(target);

    if (target === '' || Number.isNaN(numberValue)) {
      setLocalValue('');
      onValueChange(0);
      return;
    }

    const validatedValue = validateValue(numberValue);
    setLocalValue(validatedValue);
    onValueChange(validatedValue);
  };

  const handleBlur = () => {
    if (localValue === '' || localValue == 0) {
      setLocalValue(0);
      onValueChange(0);
    }
  };

  const handleFocus = () => {
    if (localValue == 0) {
      setLocalValue('');
    }
  };

  return (
    <div {...props} className={cn('flex items-center gap-1.5', className)}>
      <Button
        onClick={decrement}
        variant="white-primary"
        size="icon-sm"
        className="rounded-lg">
        <Minus />
      </Button>
      <label
        className={cn('text-muted flex gap-1', {
          'text-primary': value != 0,
        })}>
        <input
          className="w-10 text-center"
          type="number"
          max={max}
          value={localValue}
          onBlur={handleBlur}
          onFocus={handleFocus}
          onChange={(event) => {
            handleChange(event.target.value);
          }}
        />
        {degreeLabel && <span>{degreeLabel}</span>}
      </label>
      <Button
        onClick={increment}
        variant="white-primary"
        size="icon-sm"
        className="rounded-lg">
        <Plus />
      </Button>
    </div>
  );
};
