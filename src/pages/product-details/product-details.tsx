import { GeneralLayout } from '@/shared/ui';
import { NavBar } from '@/widgets/nav-bar';
import { getRouteApi } from '@tanstack/react-router';
import { useProductDetailsQuery } from '@/entities/product';
import {
  ProductActions,
  ProductBenefits,
  ProductDescription,
  ProductIngridients,
  ProductRisks,
  ProductStats,
  ProductActionsSkeletons,
  ProductPreviewImage,
  ProductMainInfo,
} from '@/widgets/product';
import { Vitamins } from '@/widgets/health';

const routeApi = getRouteApi('/_protected/products/$productId');

export const ProductDetails = () => {
  const { productId } = routeApi.useParams();

  const { data: product } = useProductDetailsQuery({
    id: Number(productId),
  });

  return (
    <GeneralLayout
      className="pt-0"
      contentCn="px-0 pb-0"
      footer={
        <>
          {product ? (
            <ProductActions product={product} />
          ) : (
            <ProductActionsSkeletons />
          )}
          <NavBar className="mt-5" />
        </>
      }>
      <div>
        <ProductPreviewImage image={product?.image} name={product?.name} />
        <div className="bg-accent-background relative z-1 flex flex-col gap-5 rounded-t-[30px] px-4 pt-7 pb-2">
          <ProductMainInfo
            name={product?.name}
            calories={product?.calories}
            unit={product?.unit}
            isExcluded={product?.isExcluded}
          />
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
