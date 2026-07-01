import type { RHFElementProps } from '../../types';

type GeneralProps = { disabled?: boolean; className?: string; label?: string };

export type AvatarPickerProps = GeneralProps & {
  value: number;
  onChange: (id: number) => void;
  disabled?: boolean;
};

export type RHFAvatarPickerProps<T> = RHFElementProps<T> & GeneralProps;
