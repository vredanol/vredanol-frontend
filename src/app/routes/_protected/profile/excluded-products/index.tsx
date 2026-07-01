import { createFileRoute } from '@tanstack/react-router';
import { ExcludedProducts } from '@/pages/excluded-products';

export const Route = createFileRoute('/_protected/profile/excluded-products/')({
  component: ExcludedProducts,
});
