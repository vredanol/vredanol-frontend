import type { RHFElementProps } from '../../types';

export type RHFInputProps<T> = React.ComponentProps<'input'> &
  RHFElementProps<T> & {
    label?: string;
    degree?: string;
    onlyNumbers?: boolean;
  };
