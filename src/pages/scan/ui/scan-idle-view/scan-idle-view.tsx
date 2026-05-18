import { NavBar } from '@/widgets/nav-bar';
import { GeneralLayout, ScannerAngles } from '@/shared/ui';
import { type ScanFormat } from '@/entities/scan';
import { useEffect } from 'react';
import { useScanner, useScanStore, usePhotoPicker } from '@/features/scan';
import { getRouteApi } from '@tanstack/react-router';
import { ManualProductSearch } from '@/widgets/scan';
import { Haptics, NotificationType } from '@capacitor/haptics';
import { toast } from '@/shared/ui/kit';

const routeApi = getRouteApi('/_protected/scan/');

export const ScanIdleView = () => {
  const navigate = routeApi.useNavigate();
  const setScanResult = useScanStore((s) => s.setScanResult);
  const setFile = useScanStore((s) => s.setFile);

  useEffect(() => {
    setScanResult(null);
    setFile(null);
  }, []);

  const navigateToResult = () => {
    navigate({
      search: { showResult: true },
    });
  };

  const onSuccessScan = async (result: {
    payload: string;
    type: ScanFormat;
  }) => {
    if (fileLoading) return;
    await Haptics.notification({ type: NotificationType.Success });

    setScanResult(result);
    navigateToResult();
  };

  const { startPickFile, fileLoading } = usePhotoPicker({
    onBeforeStart: () => stopScan(),
    onSuccess: async (file) => {
      setFile(file);
      navigateToResult();
    },
    onError: () => {
      startScan();
    },
  });

  const { scannerId, stopScan, startScan } = useScanner({
    onError: async ({ message }) => {
      toast.error(message, { noHaptics: true });
    },
    onSuccess: onSuccessScan,
    scannerId: 'html5-barcode-reader',
  });

  useEffect(() => {
    startScan();
  }, []);

  return (
    <GeneralLayout
      className="py-0"
      footer={<NavBar />}
      contentCn="px-0 pb-0"
      footerCn="bg-accent-background pb-safe-1">
      <h1 className="sr-only">Сканирование</h1>
      <div className="text-background relative aspect-square w-full">
        <div id={scannerId} className="size-full" />
        <ScannerAngles />
      </div>

      <div className="bg-accent-background h-full px-4 pb-2">
        <ManualProductSearch
          onProductSelect={(id) => onSuccessScan({ payload: id, type: 'id' })}
          onPickPhoto={startPickFile}
          disabled={fileLoading}
        />
      </div>
    </GeneralLayout>
  );
};
