import type {
  RHFAvatarPickerProps,
  AvatarPickerProps,
} from './rhf-avatar-picker.types';
import { PopoverContent, Popover, PopoverTrigger } from '../kit';
import { cn } from '../../lib/utils';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import { AvatarWithFallback } from '../avatar-with-fallback';

const AvatarPicker = ({
  className,
  value,
  onChange,
  disabled,
  label,
}: AvatarPickerProps) => {
  return (
    <Popover>
      <PopoverTrigger disabled={disabled}>
        <AvatarWithFallback
          className={cn(
            'mb-1 size-full',
            { 'opacity-50': disabled },
            className
          )}
          index={value}
        />
        {label}
      </PopoverTrigger>
      <PopoverContent className="w-fit">
        <ul className="grid grid-cols-4 gap-3">
          {Array.from({ length: 12 }).map((_, index) => (
            <li key={index} className="size-12">
              <button
                type="button"
                className="size-full"
                aria-label={`Выбрать аватар ${index}`}
                onClick={() => onChange(index)}>
                <AvatarWithFallback
                  className={cn(
                    'size-full border-3 border-transparent shadow-none transition-colors',
                    index === value && 'border-primary'
                  )}
                  index={index}
                />
              </button>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export const RHFAvatarPicker = <T extends FieldValues>({
  name,
  ...props
}: RHFAvatarPickerProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => <AvatarPicker {...field} {...props} />}
    />
  );
};
