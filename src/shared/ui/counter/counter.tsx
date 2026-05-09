import { Minus, Plus } from 'lucide-react';
import { Button, type ButtonProps } from '../kit';
import { cn } from '../../lib/utils';
import { createContext, useContext, useEffect, useState } from 'react';
import type { CounterProps } from './counter.types';

type CounterContextValue = {
  disabled: boolean;
  localValue: string | number | '';
  increment: () => void;
  decrement: () => void;
  handleChange: (target: string | number) => void;
  handleBlur: () => void;
  handleFocus: () => void;
  max: number;
};

const CounterContext = createContext<CounterContextValue | null>(null);

const useCounter = () => {
  const context = useContext(CounterContext);
  if (!context) {
    throw new Error(
      'Counter.* components must be used within a Counter component'
    );
  }
  return context;
};

type RootCounterProps = CounterProps & {
  children: React.ReactNode;
};

export const Counter = ({
  disabled = false,
  value,
  onValueChange,
  step = 1,
  min = 0,
  max = 10,
  className,
  children,
  ...props
}: RootCounterProps) => {
  const [localValue, setLocalValue] = useState<string | number | ''>(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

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

  const increment = () => {
    const newValue = (value || 0) + step;
    handleChange(newValue);
  };

  const decrement = () => {
    const newValue = (value || 0) - step;
    handleChange(newValue);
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
    <CounterContext.Provider
      value={{
        disabled,
        localValue,
        increment,
        decrement,
        handleChange,
        handleBlur,
        handleFocus,
        max,
      }}>
      <div {...props} className={cn('flex items-center gap-1.5', className)}>
        {children}
      </div>
    </CounterContext.Provider>
  );
};

const Decrement = ({ className, children, ...props }: ButtonProps) => {
  const { decrement, disabled } = useCounter();
  return (
    <Button
      disabled={disabled}
      onClick={decrement}
      variant="white-primary"
      size="icon-sm"
      className={cn('rounded-sm', className)}
      {...props}>
      {children || <Minus className="stroke-3" />}
    </Button>
  );
};

const Increment = ({ className, children, ...props }: ButtonProps) => {
  const { increment, disabled } = useCounter();
  return (
    <Button
      disabled={disabled}
      onClick={increment}
      variant="white-primary"
      size="icon-sm"
      className={cn('rounded-sm', className)}
      {...props}>
      {children || <Plus className="stroke-3" />}
    </Button>
  );
};

const Input = ({ className, ...props }: React.ComponentProps<'input'>) => {
  const { localValue, handleChange, handleBlur, handleFocus, max, disabled } =
    useCounter();
  return (
    <input
      disabled={disabled}
      className={cn(
        'w-10 bg-transparent text-center focus:outline-none',
        className
      )}
      type="number"
      max={max}
      value={localValue}
      onBlur={handleBlur}
      onFocus={handleFocus}
      onChange={(event) => handleChange(event.target.value)}
      {...props}
    />
  );
};

const Label = ({
  className,
  children,
  ...props
}: React.ComponentProps<'label'>) => {
  const { localValue } = useCounter();
  return (
    <label
      className={cn(
        'text-muted flex items-center',
        { 'text-primary': localValue != 0 },
        className
      )}
      {...props}>
      {children}
    </label>
  );
};

Counter.Decrement = Decrement;
Counter.Increment = Increment;
Counter.Input = Input;
Counter.Label = Label;
