import type { RHFElementProps } from '../../types';

export type AvatarPickerProps = {
  value: number;
  onChange: (id: number) => void;
};

export type RHFAvatarPickerProps<T> = RHFElementProps<T>;
