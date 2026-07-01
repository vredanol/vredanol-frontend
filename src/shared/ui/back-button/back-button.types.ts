import type { ButtonProps } from '../kit';

export type BackButtonProps = Omit<ButtonProps, 'children'> & {
  onClick?: () => void;
  isX?: boolean;
};
