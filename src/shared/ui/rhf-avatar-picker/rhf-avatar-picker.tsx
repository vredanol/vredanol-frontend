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

const AvatarPicker = ({ value, onChange }: AvatarPickerProps) => {
  return (
    <Popover>
      <PopoverTrigger>
        <Avatar className="mb-1 size-30">
          <AvatarImage
            src={`/images/avatars/image-${value}.png`}
            alt={`Аватар ${value}`}
          />
          <AvatarFallback>ВН</AvatarFallback>
        </Avatar>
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
                <Avatar className="size-full">
                  <AvatarImage
                    src={`/images/avatars/image-${index}.png`}
                    alt={`Аватар ${index}`}
                    className={cn(
                      'border-3 border-transparent transition-colors',
                      index === value && 'border-primary'
                    )}
                  />
                  <AvatarFallback>ВН</AvatarFallback>
                </Avatar>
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
