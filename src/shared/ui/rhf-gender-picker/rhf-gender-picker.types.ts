import type { Gender, RHFElementProps } from '../../types';

export type GenderPickerProps = {
  value: Gender;
  onChange: (value: Gender) => void;
  className?: string;
};

export type RHFGenderPickerProps<T> = RHFElementProps<T> & {
  className?: string;
};
