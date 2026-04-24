import { Button } from '@/shared/ui/kit';
import type { ExcludedProductsLinkProps } from './excluded-products-link.types';
import { Link } from '@tanstack/react-router';
import { useExcludedProductsQuery } from '../../api';
import { Loader2 } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

export const ExcludedProductsLink = ({
  className,
}: ExcludedProductsLinkProps) => {
  const {
    data: excludedProducts,
    isLoading,
    isError,
  } = useExcludedProductsQuery();

  const excludedProductsCount = excludedProducts?.length;

  return (
    <Button
      asChild
      variant="primary"
      className={cn(
        'flex w-full items-center justify-between gap-2 text-left',
        className
      )}>
      <Link to="/profile/excluded-products">
        Исключенные продукты
        {!isLoading ? (
          <span className="bg-background text-primary rounded-2xl px-1.5 py-0.5 leading-[1.33]">
            {isError ? '?' : excludedProductsCount}
          </span>
        ) : (
          <Loader2 className="animate-spin" />
        )}
      </Link>
    </Button>
  );
};
