import { toast as sonnerToast } from 'sonner';
import { CircleAlert, Smile } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Toaster as Sonner, type ToasterProps } from 'sonner';
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from 'lucide-react';
import { Tableware } from '@/shared/assets/svg';
import { Haptics, NotificationType } from '@capacitor/haptics';

export const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      position="top-left"
      offset="16px"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          '--normal-bg': 'var(--primary)',
          '--normal-text': 'var(--background)',
          '--border-radius': 'calc(var(--radius) * 1.25)',
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: 'cn-toast',
        },
      }}
      {...props}
    />
  );
};

type ToastVariant = 'success' | 'error' | 'danger';
type ToastPosition = 'top' | 'bottom';

type CustomToastProps = {
  title: string;
  variant?: ToastVariant;
  textClassName?: string;
  containerClassName?: string;
};

type ToastOptions = Omit<CustomToastProps, 'title' | 'variant'> & {
  position?: ToastPosition;
  noHaptics?: boolean;
};

const CustomToastItem = ({
  title,
  variant = 'success',
  textClassName,
  containerClassName,
}: CustomToastProps) => {
  const variants = {
    success: {
      colorsCn: 'bg-green-500 text-background',
      Icon: Smile,
    },
    error: {
      colorsCn: 'bg-mistake text-background',
      Icon: CircleAlert,
    },
    danger: {
      colorsCn: 'bg-destructive text-background',
      Icon: Tableware,
    },
  };

  const { colorsCn, Icon } = variants[variant];

  return (
    <div className="-mt-safe-1 -mb-safe-3 flex w-[calc(100dvw-2rem)] items-center justify-center">
      <div
        className={cn(
          'flex w-[min(100%,416px)] flex-col items-center justify-center gap-2 rounded-xl px-4 py-5 shadow-lg',
          colorsCn,
          containerClassName
        )}>
        <div className={cn('text-center font-semibold', textClassName)}>
          <p className="font-semibold">{title}</p>
        </div>
        <Icon className="size-6" />
      </div>
    </div>
  );
};

const hapticsByVariant = async (variant: ToastVariant) => {
  const map = {
    success: () => Haptics.notification({ type: NotificationType.Success }),
    error: () => Haptics.notification({ type: NotificationType.Warning }),
    danger: () => Haptics.notification({ type: NotificationType.Error }),
  };

  await map[variant]();
};

const createToast = (variant: ToastVariant) => {
  return (title: string, options?: ToastOptions) => {
    if (!options?.noHaptics) {
      hapticsByVariant(variant);
    }
    const { position = 'top', ...restOptions } = options || {};

    const sonnerPosition = position === 'bottom' ? 'bottom-left' : 'top-left';

    return sonnerToast.custom(
      () => (
        <CustomToastItem title={title} variant={variant} {...restOptions} />
      ),
      {
        position: sonnerPosition,
      }
    );
  };
};

export const toast = {
  success: createToast('success'),
  error: createToast('error'),
  danger: createToast('danger'),
};
