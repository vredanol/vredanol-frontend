import { GeneralLayout, BackButton, ImageWithFallback } from '@/shared/ui';
import { NavBar } from '@/widgets/nav-bar';
import { getRouteApi } from '@tanstack/react-router';
import {
  useProductDetailsQuery,
  PRODUCT_UNIT_SETTINGS,
} from '@/entities/product';
import {
  ProductActions,
  ProductBenefits,
  ProductDescription,
  ProductIngridients,
  ProductRisks,
  ProductStats,
  ProductActionsSkeletons,
} from '@/widgets/product';
import { Vitamins } from '@/widgets/vitamins';
import { Skeleton } from '@/shared/ui/kit';
import { cn } from '@/shared/lib/utils';
import { Loader2 } from 'lucide-react';

const routeApi = getRouteApi('/_protected/products/$productId');

export const ProductDetails = () => {
  const { productId } = routeApi.useParams();

  const { data: product } = useProductDetailsQuery({
    id: Number(productId),
  });

  return (
    <GeneralLayout
      className="p-0"
      contentCn="px-0 pb-0"
      footer={
        <>
          {product ? (
            <ProductActions product={product} />
          ) : (
            <ProductActionsSkeletons />
          )}
          <NavBar className="my-5" />
        </>
      }>
      <div>
        <div className="bg-mistake/5 sticky top-0 -mb-6 h-[40dvh] w-full">
          <ImageWithFallback
            src={product?.image}
            alt={product?.name}
            className="h-full w-full object-cover object-center"
            wrapperClassName="h-full w-full"
            fallback={
              <Loader2 className="text-muted/40 absolute top-1/2 left-1/2 z-1 size-14 -translate-x-1/2 -translate-y-1/2 animate-spin" />
            }
          />
          <BackButton isX />
        </div>
        <div className="bg-accent-background relative z-1 flex flex-col gap-5 rounded-t-[30px] px-4 pt-7 pb-2">
          <div className="mb-2.5 flex flex-col items-center gap-2">
            {product ? (
              <h1 className="text-center text-[40px] leading-[1.05] font-black">
                {product.name}
              </h1>
            ) : (
              <Skeleton className="h-10.5 w-3/4" />
            )}
            {product ? (
              <p className="text-muted text-center text-2xl leading-[1.33]">
                {product.calories} ккал{' '}
                {PRODUCT_UNIT_SETTINGS[product.unit].NUTRITION_LABEL}
              </p>
            ) : (
              <Skeleton className="h-8 w-1/2" />
            )}
            {product ? (
              <p
                className={cn(
                  'text-center text-2xl leading-[1.2] font-semibold',
                  {
                    'text-primary': !product.isExcluded,
                    'text-accent-destructive': product.isExcluded,
                  }
                )}>
                {product.isExcluded
                  ? 'Исключен из рациона'
                  : 'Подходит под ваш рацион'}
              </p>
            ) : (
              <Skeleton className="h-6 w-3/4" />
            )}
          </div>
          <ProductStats
            unit={product?.unit}
            fats={product?.fats}
            carbohydrates={product?.carbohydrates}
            proteins={product?.proteins}
            hazardRate={product?.hazardRate}
          />
          <Vitamins items={product?.vitamins} />
          <ProductDescription description={product?.description} />
          <ProductIngridients ingridients={product?.ingridients} />
          <ProductBenefits benefits={product?.benefits} />
          <ProductRisks risks={product?.risks} />
        </div>
      </div>
    </GeneralLayout>
  );
};
