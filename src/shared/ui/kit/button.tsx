import * as React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { buttonVariants } from './button-variants';
import { Loader2 } from 'lucide-react';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

type Ripple = {
  x: number;
  y: number;
  id: number;
};

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    rippleColor?: string;
    loading?: boolean;
    withHaptics?: boolean;
  };

function Button({
  className,
  type = 'button',
  variant = 'primary',
  size = 'default',
  asChild = false,
  rippleColor,
  children,
  onClick,
  loading,
  disabled,
  withHaptics,
  ...props
}: ButtonProps) {
  const [ripples, setRipples] = React.useState<Ripple[]>([]);
  const isRippleEnabled = variant !== 'ghost';

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (withHaptics) {
      await Haptics.impact({ style: ImpactStyle.Light });
    }

    onClick?.(e);

    if (!isRippleEnabled) return;

    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = {
      x,
      y,
      id: Date.now(),
    };

    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  const ripplesNode =
    isRippleEnabled &&
    ripples.map((ripple) => (
      <motion.span
        key={ripple.id}
        className="pointer-events-none absolute rounded-full"
        style={{
          left: ripple.x,
          top: ripple.y,
          backgroundColor: rippleColor || 'currentColor',
        }}
        initial={{ width: 0, height: 0, opacity: rippleColor ? 1 : 0.35 }}
        animate={{
          width: 500,
          height: 500,
          opacity: 0,
          x: -250,
          y: -250,
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
    ));

  const Comp = (
    asChild ? Slot.Root : isRippleEnabled ? motion.button : 'button'
  ) as React.ElementType;

  return (
    <Comp
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(
        buttonVariants({ variant, size, className }),
        isRippleEnabled && 'relative overflow-hidden'
      )}
      onClick={handleClick}
      disabled={loading || disabled}
      {...props}>
      {loading ? (
        <Loader2 className="size-6 animate-spin" />
      ) : asChild ? (
        <Slot.Slottable>{children}</Slot.Slottable>
      ) : (
        children
      )}

      {ripplesNode}
    </Comp>
  );
}

export { Button, buttonVariants };
