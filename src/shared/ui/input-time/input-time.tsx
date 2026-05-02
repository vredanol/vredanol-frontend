import { Clock } from 'lucide-react';
import type { InputTimeProps } from './input-time.types';
import { cn } from '../../lib/utils';
import { useState, useEffect } from 'react';

export const InputTime = ({
  value,
  onValueChange,
  className,
  ...props
}: InputTimeProps) => {
  const [localValue, setLocalValue] = useState<string>(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setLocalValue(newValue);
    onValueChange(newValue);
  };

  const handleBlur = () => {
    if (!localValue) {
      setLocalValue('00:00');
      onValueChange('00:00');
    }
  };

  return (
    <div className={cn('relative', className)}>
      <input
        {...props}
        className="text-primary [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
        type="time"
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <Clock className="text-primary pointer-events-none absolute top-[3px] right-1 size-3.5" />
    </div>
  );
};
