import { NavBar } from '@/widgets/nav-bar';
import { ExpandableCard, GeneralLayout } from '@/shared/ui';
import { Button, Skeleton } from '@/shared/ui/kit';
import { getRouteApi } from '@tanstack/react-router';
import {
  ProductMainInfo,
  ProductPreviewImage,
  ProductAddAction,
} from '@/widgets/product';
import { useScanStore, useProcessScan } from '@/features/scan';

const routeApi = getRouteApi('/_protected/scan/');

export const ScanResultView = () => {
  const setScanResult = useScanStore((s) => s.setScanResult);
  const setFile = useScanStore((s) => s.setFile);
  const navigate = routeApi.useNavigate();

  const onBack = () => {
    navigate({
      search: { showResult: false },
    });
    setScanResult(null);
    setFile(null);
  };

  const { product, isLoading } = useProcessScan({ onBack });

  const productId = product?.id;

  const navigateDetails = () => {
    if (!productId) {
      return;
    }

    navigate({
      to: '/products/$productId',
      params: {
        productId: productId.toString(),
      },
      search: {
        scanId: product.scanId,
      },
    });
  };

  return (
    <GeneralLayout
      className="py-0"
      contentCn="px-0 pb-0"
      footer={<NavBar />}
      footerCn="pb-safe-1">
      <div>
        <ProductPreviewImage
          image={product?.image}
          name={product?.name}
          onBack={onBack}
        />
        <div className="bg-accent-background relative z-1 flex flex-col gap-5 rounded-t-[30px] px-4 pt-7 pb-2">
          <ProductMainInfo
            name={product?.name}
            calories={product?.calories}
            unit={product?.unit}
            isExcluded={product?.isExcluded}
          />
          {product?.description ? (
            <ExpandableCard
              title="Описание"
              description={product.description}
            />
          ) : (
            <Skeleton className="h-15 w-full" />
          )}

          {product ? (
            <ProductAddAction product={product} scanId={product.scanId} />
          ) : (
            <div className="flex gap-2">
              <Skeleton className="h-12.5 grow-3" />
              <Skeleton className="h-12.5 grow-2" />
            </div>
          )}

          <Button
            variant="black"
            disabled={!productId || isLoading}
            onClick={navigateDetails}>
            Подробнее
          </Button>
        </div>
      </div>
    </GeneralLayout>
  );
};
