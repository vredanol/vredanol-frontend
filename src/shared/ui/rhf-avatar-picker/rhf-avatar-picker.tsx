import type {
  RHFAvatarPickerProps,
  AvatarPickerProps,
} from './rhf-avatar-picker.types';
import {
  PopoverContent,
  Popover,
  PopoverTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '../kit';
import { cn } from '../../lib/utils';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import { AvatarWithFallback } from '../avatar-with-fallback';

const AvatarPicker = ({ value, onChange }: AvatarPickerProps) => {
  return (
    <Popover>
      <PopoverTrigger>
        <AvatarWithFallback className="mb-1 size-30" index={value} />
        Выбрать аватар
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
                    'size-full border-3 border-transparent transition-colors',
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
