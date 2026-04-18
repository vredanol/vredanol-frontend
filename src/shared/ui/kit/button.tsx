import * as React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { motion } from 'motion/react';
import { cn } from '@/shared/lib/utils';
import { buttonVariants } from './button-variants';

interface Ripple {
  x: number;
  y: number;
  id: number;
}

function Button({
  className,
  variant = 'primary',
  size = 'default',
  asChild = false,
  rippleColor,
  children,
  onClick,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    rippleColor?: string;
  }) {
  const [ripples, setRipples] = React.useState<Ripple[]>([]);
  const isRippleEnabled = variant !== 'link';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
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

  if (asChild) {
    return (
      <Slot.Root
        data-slot="button"
        data-variant={variant}
        data-size={size}
        className={cn(
          buttonVariants({ variant, size, className }),
          isRippleEnabled && 'relative overflow-hidden'
        )}
        onClick={handleClick as any}
        {...props}>
        <Slot.Slottable>{children}</Slot.Slottable>
        {ripplesNode}
      </Slot.Root>
    );
  }

  const Comp = isRippleEnabled ? motion.button : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(
        buttonVariants({ variant, size, className }),
        isRippleEnabled && 'relative overflow-hidden'
      )}
      onClick={handleClick as any}
      {...(props as any)}>
      {children}
      {ripplesNode}
    </Comp>
  );
}

export { Button, buttonVariants };
