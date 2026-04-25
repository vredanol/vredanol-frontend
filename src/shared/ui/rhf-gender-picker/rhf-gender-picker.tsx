import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import type {
  GenderPickerProps,
  RHFGenderPickerProps,
} from './rhf-gender-picker.types';
import { Button } from '../kit';
import { cn } from '../../lib/utils';
import { GENDERS } from '@/shared/const';

const GenderPicker = ({ value, onChange, ...props }: GenderPickerProps) => {
  return (
    <div {...props}>
      <span>Выберите пол</span>
      <div className={cn('mt-2 grid grid-cols-2 gap-4')}>
        {GENDERS.map((gender, index) => (
          <Button
            key={gender}
            variant={value === index ? 'primary' : 'primary-outline'}
            onClick={() => onChange(index)}
            className={cn(value === index && 'hover:bg-primary!')}>
            {gender}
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
