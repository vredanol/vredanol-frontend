import { NavBar } from '@/widgets/nav-bar';
import { GeneralLayout, InputLabel, List } from '@/shared/ui';
import { WebQrScanner } from '@/entities/scan';
import { Button, Skeleton, toast } from '@/shared/ui/kit';
import { ProductCard, useProductsCatalogQuery } from '@/entities/product';
import { useDebounce } from '@/shared/hooks';
import { useEffect, useState } from 'react';
import { useScanStore } from '@/features/scan';
import { getRouteApi } from '@tanstack/react-router';
import { Camera } from '@capacitor/camera';

const routeApi = getRouteApi('/_protected/scan/');

export const ScanIdleView = () => {
  const navigate = routeApi.useNavigate();
  const setCurrentId = useScanStore((s) => s.setCurrentId);
  const setFile = useScanStore((s) => s.setFile);
  const [fileLoading, setFileLoading] = useState<boolean>(false);
  const [search, setSearch] = useState<string>('');
  const debouncedSearch = useDebounce(search, 500);
  const { data: catalog } = useProductsCatalogQuery(
    {
      name: debouncedSearch,
    },
    { disabled: !debouncedSearch }
  );

  useEffect(() => {
    setCurrentId(null);
    setFile(null);
  }, []);

  const navigateToResult = () => {
    navigate({
      search: { showResult: true },
    });
  };

  const startScan = (id: string | number) => {
    if (fileLoading) return;

    setCurrentId(Number(id));
    navigateToResult();
  };

  const startPickFile = async () => {
    if (fileLoading) return;
    try {
      // TODO - kil qr scanner
      const result = await Camera.takePhoto({
        quality: 90,
        editable: 'external',
        includeMetadata: true,
      });

      if (!result.webPath) return;

      setFileLoading(true);
      const response = await fetch(result.webPath);
      const blob = await response.blob();

      const extension = blob.type.split('/')[1] || 'jpg';

      const file = new File([blob], `photo_${Date.now()}.${extension}`, {
        type: blob.type,
      });
      console.log(file);

      setFile(file);
      navigateToResult();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Выбор отменен или произошла ошибка'
      );
    } finally {
      setFileLoading(false);
    }
  };

  return (
    <GeneralLayout className="pt-0" footer={<NavBar />} contentCn="px-0">
      <h1 className="sr-only">Сканирование</h1>
      <WebQrScanner
        onSuccess={startScan}
        onError={(err) => console.error(err)}
      />
      <div className="px-4">
        <div className="card mt-8 rounded-b-[30px]! p-5!">
          <h2 className="mt-2 text-center text-xl font-semibold">
            Узнать о продукте
          </h2>
          <InputLabel
            bgCn="bg-background!"
            label="Ввести вручную"
            placeholder="Введите название или штрихкод"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={fileLoading}
          />
          {search && (
            <List
              items={catalog}
              renderItem={(product) => (
                <ProductCard
                  product={product}
                  onFollow={({ id }) => startScan(id)}
                />
              )}
              renderSkeleton={() => <Skeleton className="h-16 rounded-full" />}
              emptyProps={{
                description: 'Ничего не найдено',
              }}
            />
          )}
          <Button
            variant="black"
            onClick={startPickFile}
            className="w-full"
            disabled={fileLoading}>
            Распознать по фото
          </Button>
        </div>
      </div>
    </GeneralLayout>
  );
};
