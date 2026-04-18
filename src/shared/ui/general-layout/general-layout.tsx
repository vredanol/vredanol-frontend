import { cn } from '../../lib/utils';
import type { GeneralLayoutProps } from './general-layout.types';

export const GeneralLayout = ({
  className,
  children,
  header,
  footer,
  ...props
}: GeneralLayoutProps) => {
  return (
    <div
      className={cn('flex min-h-dvh flex-col gap-5 px-4 py-5', className)}
      {...props}>
      {header && <header className="shrink-0">{header}</header>}
      <main className="flex flex-1 overflow-y-auto">{children}</main>
      {footer && <footer className="shrink-0">{footer}</footer>}
    </div>
  );
};
