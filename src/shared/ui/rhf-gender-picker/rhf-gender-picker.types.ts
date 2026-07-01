import type { RHFElementProps } from '../../types';

export type GenderPickerProps = {
  value: number;
  onChange: (value: number) => void;
  className?: string;
};

export type RHFGenderPickerProps<T> = RHFElementProps<T> & {
  className?: string;
};
