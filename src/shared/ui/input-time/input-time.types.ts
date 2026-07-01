import type { InputHTMLAttributes } from 'react';

export type InputTimeProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange'
> & {
  value: string;
  onValueChange: (value: string) => void;
};
