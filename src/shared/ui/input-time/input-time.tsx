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
    <div className={cn('relative w-15', className)}>
      <input
        {...props}
        className="text-primary block w-full appearance-none bg-transparent text-sm"
        type="time"
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <Clock className="text-primary pointer-events-none absolute top-[calc(50%-0.5px)] right-0 size-3 -translate-1/2" />
    </div>
  );
};
