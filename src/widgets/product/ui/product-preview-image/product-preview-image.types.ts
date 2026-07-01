import type { DetailedProduct } from '@/entities/product';

export type ProductPreviewImageProps = React.HTMLAttributes<HTMLDivElement> &
  Partial<Pick<DetailedProduct, 'image' | 'name'>> & { onBack?: () => void };
