import { Link } from '@tanstack/react-router';
import type { AuthFooterProps } from './auth-footer.types';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/kit';

export const AuthFooter = ({ className, ...props }: AuthFooterProps) => {
  return (
    <footer {...props} className={cn('flex flex-col', className)}>
      <Button
        asChild
        variant="ghost"
        size="link"
        className="text-muted mt-2 text-center leading-normal underline">
        <Link to="/policy">Политика обработки персональных данных</Link>
      </Button>
      <span className="text-muted text-center text-sm leading-normal">
        ООО «Вреда ноль»
      </span>
    </footer>
  );
};
