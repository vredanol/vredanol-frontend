import { ProductDetails } from '@/pages/product-details';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_protected/products/$productId')({
  component: ProductDetails,
});
