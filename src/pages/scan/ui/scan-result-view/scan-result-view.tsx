import { NavBar } from '@/widgets/nav-bar';
import { ExpandableCard, GeneralLayout } from '@/shared/ui';
import { Button, Skeleton, toast } from '@/shared/ui/kit';
import { getRouteApi } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import type { ProductScanResult } from '@/entities/scan';
import {
  ProductMainInfo,
  ProductPreviewImage,
  ProductAddAction,
} from '@/widgets/product';
import {
  useRecognizeMutation,
  useScanMutation,
  useScanStore,
} from '@/features/scan';

const routeApi = getRouteApi('/_protected/scan/');

export const ScanResultView = () => {
  const currentId = useScanStore((s) => s.currentId);
  const setCurrentId = useScanStore((s) => s.setCurrentId);
  const setFile = useScanStore((s) => s.setFile);
  const file = useScanStore((s) => s.file);
  const navigate = routeApi.useNavigate();
  const [product, setProduct] = useState<ProductScanResult>(null);
  const { mutateAsync: recognizeMutateAsync } = useRecognizeMutation();
  const { mutateAsync: scanMutateAsync } = useScanMutation();

  useEffect(() => {
    const scanProduct = async () => {
      try {
        let response;
        if (currentId !== null) {
          response = await scanMutateAsync({ id: currentId });
        } else if (file) {
          response = await recognizeMutateAsync({ image: file });
        } else {
          onBack();
          return;
        }
        setProduct(response);
      } catch (error) {
        onBack();
        toast.error(
          error instanceof Error ? error.message : 'Ошибка сканирования'
        );
      }
    };
    scanProduct();
  }, []);

  const onBack = () => {
    navigate({
      search: { showResult: false },
    });
    setProduct(null);
    setCurrentId(null);
    setFile(null);
  };

  const productId = currentId ?? product?.id;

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
        scanId: product?.scanId,
      },
    });
  };

  return (
    <GeneralLayout
      className="p-0"
      contentCn="px-0 pb-0"
      footer={<NavBar className="my-5" />}>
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
            disabled={!productId}
            onClick={navigateDetails}>
            Подробнее
          </Button>
        </div>
      </div>
    </GeneralLayout>
  );
};
