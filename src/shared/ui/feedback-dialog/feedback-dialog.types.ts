import type { ReactNode } from 'react';
import type { DialogProps } from '../kit';

export type FeedbackDialogProps = DialogProps & {
  trigger: ReactNode;
  title: ReactNode;
  description: string;
  showResult: boolean;
  successMessage: ReactNode;
  successIcon: ReactNode;
  variant?: 'primary' | 'destructive';
  children: ReactNode;
  footer?: ReactNode;
};
