import type { RHFElementProps } from '../../types';

export type RHFInputOTPProps<T> = RHFElementProps<T> & {
  maxLength: number;
};
