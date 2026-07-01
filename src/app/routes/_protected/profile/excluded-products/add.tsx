import { createFileRoute } from '@tanstack/react-router';
import { AddExcludedProducts } from '@/pages/add-excluded-products';

export const Route = createFileRoute(
  '/_protected/profile/excluded-products/add'
)({
  component: AddExcludedProducts,
});
