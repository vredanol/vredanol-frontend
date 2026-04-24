import type { ElementType } from 'react';
import { cn } from '../../lib/utils';
import type { GeneralLayoutProps } from './general-layout.types';

export const GeneralLayout = <T extends ElementType = 'div'>({
  as,
  className,
  children,
  header,
  footer,
  ...props
}: GeneralLayoutProps<T>) => {
  const Component = as || 'div';

  return (
    <>
      <Component
        className={cn(
          'border-muted-foreground/15 relative flex h-dvh flex-col gap-5 border-x px-4 py-5',
          className
        )}
        {...props}>
        {header && <header className="shrink-0">{header}</header>}
        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto pb-2">
          {children}
        </main>
        {footer && <footer className="shrink-0">{footer}</footer>}
      </Component>
    </>
  );
};
