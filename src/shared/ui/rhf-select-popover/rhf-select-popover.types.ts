import type { FieldValues } from 'react-hook-form';
import type { RHFElementProps } from '../../types';

export type RHFSelectPopoverProps<
  TFieldValues extends FieldValues,
  TValue,
> = RHFElementProps<TFieldValues> & {
  label: string;
  options: SelectOption<TValue>[];
  disabled?: boolean;
};

export type SelectOption<TValue> = {
  label: string;
  value: TValue;
};
