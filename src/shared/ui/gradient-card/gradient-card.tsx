import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import styles from './gradient-card.module.css';
import type { GradientCardProps } from './gradient-card.types';

export const GradientCard = forwardRef<HTMLDivElement, GradientCardProps>(
  ({ className, children, gradient, borderWidth, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(styles.card, className)}
        style={
          {
            '--border-gradient': gradient,
            '--border-width': borderWidth ? `${borderWidth}px` : undefined,
          } as React.CSSProperties
        }
        {...props}>
        {children}
      </div>
    );
  }
);
GradientCard.displayName = 'GradientCard';
