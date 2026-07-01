import { ExcludeProductDialog } from '@/features/excluded-products';
import { ProductAddAction } from '../product-add-action';
import { getRouteApi } from '@tanstack/react-router';
import type { ProductActionsProps } from './product-actions.types';

const routeApi = getRouteApi('/_protected/products/$productId');

export const ProductActions = ({
  product,
  className,
  ...props
}: ProductActionsProps) => {
  const { scanId } = routeApi.useSearch();

  const { isExcluded } = product;

  return (
    <div className="flex flex-col gap-2" {...props}>
      <ProductAddAction product={product} scanId={scanId} />
      {!isExcluded && <ExcludeProductDialog product={product} />}
    </div>
  );
};
