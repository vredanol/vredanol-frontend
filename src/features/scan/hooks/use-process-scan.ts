import { useEffect, useState } from 'react';
import { toast } from '@/shared/ui/kit';
import type { ProductScanResult } from '@/entities/scan';
import { useScanMutation } from '../api';
import { useScanStore } from '../model';

export const useProcessScan = ({ onBack }: { onBack: () => void }) => {
  const scanResult = useScanStore((s) => s.scanResult);
  const [product, setProduct] = useState<ProductScanResult>(null);
  const { mutateAsync: scanMutateAsync, isPending: isScanning } =
    useScanMutation();

  useEffect(() => {
    if (product) {
      return;
    }

    const scanProduct = async () => {
      try {
        if (scanResult === null) {
          onBack();
          return;
        }
        const response = await scanMutateAsync(scanResult);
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

  return { product, isLoading: isScanning };
};
