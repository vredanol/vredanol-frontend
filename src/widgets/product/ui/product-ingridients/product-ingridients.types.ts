import type { DetailedProduct } from '@/entities/product';

export type ProductIngridientsProps = React.HTMLAttributes<HTMLDivElement> &
  Partial<Pick<DetailedProduct, 'ingridients'>>;
