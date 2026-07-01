import { ProductDetails } from '@/pages/product-details';
import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

const searchSchema = z.object({
  scanId: z.number().optional(),
});

export const Route = createFileRoute('/_protected/products/$productId')({
  component: ProductDetails,
  validateSearch: searchSchema,
});
