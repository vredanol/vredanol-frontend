import type { Product } from '@/entities/product';
import type { z } from 'zod';
import type { addProductSchema } from './product-add-action.const';

export type ProductAddActionProps = React.HTMLAttributes<HTMLDivElement> & {
  scanId?: number;
  product: Product;
};

export type AddProductFormValues = z.infer<typeof addProductSchema>;
