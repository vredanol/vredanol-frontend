import type { RHFElementProps } from '../../types';

export type RHFInputProps<T> = React.ComponentProps<'input'> &
  RHFElementProps<T> & {
    label?: string;
    unit?: string;
    onlyNumbers?: boolean;
  };
