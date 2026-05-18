import type { ElementType } from 'react';
import { cn } from '../../lib/utils';
import type { GeneralLayoutProps } from './general-layout.types';

export const GeneralLayout = <T extends ElementType = 'div'>({
  as,
  className,
  contentCn,
  footerCn,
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
          'border-muted-foreground/15 pt-safe-0 pb-safe-1 relative flex h-dvh flex-col border-x',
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
        {footer && (
          <footer className={cn(footerCn, 'shrink-0 px-4 pt-5')}>
            {footer}
          </footer>
        )}
      </Component>
    </>
  );
};
