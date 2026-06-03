import { useEffect, useState } from 'react';
import { toast } from '@/shared/ui/kit';
import type { ProductScanResult } from '@/entities/scan';
import { useRecognizeMutation, useScanMutation } from '../api';
import { useScanStore } from '../model';

export const useProcessScan = ({ onBack }: { onBack: () => void }) => {
  const scanResult = useScanStore((s) => s.scanResult);
  const file = useScanStore((s) => s.file);
  const [product, setProduct] = useState<ProductScanResult>(null);
  const { mutateAsync: recognizeMutateAsync, isPending: isRecognizing } =
    useRecognizeMutation();
  const { mutateAsync: scanMutateAsync, isPending: isScanning } =
    useScanMutation();

  useEffect(() => {
    if (product) {
      return;
    }

    const scanProduct = async () => {
      try {
        let response;
        if (scanResult !== null) {
          response = await scanMutateAsync(scanResult);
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

  return { product, isLoading: isRecognizing || isScanning };
};
