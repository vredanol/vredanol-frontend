import type { ElementType } from 'react';
import { cn } from '../../lib/utils';
import type { GeneralLayoutProps } from './general-layout.types';

export const GeneralLayout = <T extends ElementType = 'div'>({
  as,
  className,
  contentCn,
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
          'border-muted-foreground/15 relative flex h-dvh flex-col gap-5 border-x py-5',
          className
        )}
        {...props}>
        {header && <header className="shrink-0 px-4">{header}</header>}
        <main className="flex min-h-0 flex-1 flex-col">
          <div
            className={cn(
              'flex flex-1 flex-col overflow-y-auto px-4 pb-2 [overflow-clip-margin:4px]',
              contentCn
            )}>
            {children}
          </div>
        </main>
        {footer && <footer className="shrink-0 px-4">{footer}</footer>}
      </Component>
    </>
  );
};
