import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '../kit';
import { cn } from '../../lib/utils';
import type { FeedbackDialogProps } from './feedback-dialog.types';

export const FeedbackDialog = ({
  trigger,
  title,
  description,
  showResult,
  successMessage,
  successIcon,
  variant = 'primary',
  children,
  footer,
  open,
  onOpenChange,
  ...props
}: FeedbackDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} {...props}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        showCloseButton={!showResult}
        className={cn('bg-accent-background', {
          'bg-primary': showResult && variant === 'primary',
          'bg-destructive': showResult && variant === 'destructive',
        })}>
        {!showResult ? (
          <>
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription className="sr-only">
                {description}
              </DialogDescription>
            </DialogHeader>

            <div className="max-h-[calc(100dvh-2rem-2rem-2rem-5rem-4.125rem)] min-w-0 overflow-y-auto pr-2">
              {children}
            </div>

            {footer && <DialogFooter>{footer}</DialogFooter>}
          </>
        ) : (
          <>
            <DialogTitle className="sr-only">{description} - Успех</DialogTitle>
            <DialogDescription className="sr-only">
              {description}
            </DialogDescription>
            <div className="text-background flex flex-col items-center justify-center gap-2.5 py-7.5">
              <p className="text-center text-base font-semibold">
                {successMessage}
              </p>
              {successIcon}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
