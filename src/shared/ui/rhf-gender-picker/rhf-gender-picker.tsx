import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import type {
  GenderPickerProps,
  RHFGenderPickerProps,
} from './rhf-gender-picker.types';
import { Button } from '../kit';
import { cn } from '../../lib/utils';

const GENDERS = ['male', 'female'] as const;

const GenderPicker = ({ value, onChange, ...props }: GenderPickerProps) => {
  return (
    <div {...props}>
      <span>Выберите пол</span>
      <div className={cn('mt-2 grid grid-cols-2 gap-4')}>
        {GENDERS.map((gender) => (
          <Button
            key={gender}
            type="button"
            variant={value === gender ? 'primary' : 'primary-outline'}
            onClick={() => onChange(gender)}
            className={cn(value === gender && 'hover:bg-primary!')}>
            {gender === 'male' ? 'Мужской' : 'Женский'}
          </Button>
        ))}
      </div>
    </div>
  );
};

export const RHFGenderPicker = <T extends FieldValues>({
  name,
  ...props
}: RHFGenderPickerProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => <GenderPicker {...field} {...props} />}
    />
  );
};
