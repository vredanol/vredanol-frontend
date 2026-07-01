import { cn } from '@/shared/lib/utils';
import type { ProductCardProps } from './product-card.types';
import { Button } from '@/shared/ui/kit';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { PRODUCT_UNIT_SETTINGS } from '../../const';

export const ProductCard = ({
  className,
  product,
  onFollow,
  ...props
}: ProductCardProps) => {
  const { image, name, id, unit } = product;
  const navigate = useNavigate();

  const handleFollow = () => {
    if (onFollow) {
      onFollow(product);
    } else {
      navigate({
        to: '/products/$productId',
        params: {
          productId: String(id),
        },
      });
    }
  };

  return (
    <div
      {...props}
      className={cn(
        'bg-accent-background flex items-center justify-between gap-6 rounded-full px-4 py-2.5 shadow-md',
        className
      )}>
      <div className="flex min-w-0 items-center gap-4">
        <img
          src={image}
          alt={name}
          className="size-12 shrink-0 rounded-full shadow-md"
        />
        <div className="flex min-w-0 flex-col">
          <div className="truncate">{name}</div>
          <p className="text-muted truncate text-sm">
            {product.calories} ккал{' '}
            {PRODUCT_UNIT_SETTINGS[unit].NUTRITION_LABEL}
          </p>
        </div>
      </div>
      <Button
        className="bg-background"
        aria-label={`Подробнее о ${name}`}
        size="icon-2lg"
        variant="white-primary"
        onClick={handleFollow}>
        <ChevronRight className="size-10 translate-x-px" />
      </Button>
    </div>
  );
};
