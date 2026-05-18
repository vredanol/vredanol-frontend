import { useState, useRef, useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { BarcodeFormat } from '@capacitor-mlkit/barcode-scanning';
import { toast } from '@/shared/ui/kit';
import type { Html5Qrcode } from 'html5-qrcode';
import type { ScanRequest } from '@/entities/scan';
import { normalizeScanFormat } from '../lib';

type UseScannerOptions = {
  scannerId?: string;
  onSuccess?: (result: ScanRequest) => void;
  onError?: (error: Error) => void;
};

export const useScanner = (options?: UseScannerOptions) => {
  const [isScanning, setIsScanning] = useState(false);
  const scannerId = options?.scannerId || 'html5-barcode-reader';

  const webScannerRef = useRef<Html5Qrcode>(null);
  const isInitialized = useRef(false);

  const stopNativeScan = async () => {
    const { BarcodeScanner } =
      await import('@capacitor-mlkit/barcode-scanning');
    document.body.classList.remove('hide-bg');
    await BarcodeScanner.removeAllListeners();
    await BarcodeScanner.stopScan();
  };

  const stopWebScan = async () => {
    if (webScannerRef.current) {
      await webScannerRef.current.stop();
      webScannerRef.current.clear();
      webScannerRef.current = null;
    }
  };

  const startNativeScan = async (stopCurrentScan: () => Promise<void>) => {
    const { BarcodeScanner } =
      await import('@capacitor-mlkit/barcode-scanning');

    const { camera } = await BarcodeScanner.requestPermissions();
    if (camera !== 'granted' && camera !== 'limited') {
      throw new Error('Нет доступа к камере');
    }

    await BarcodeScanner.addListener('barcodesScanned', async (res) => {
      if (res.barcodes.length > 0) {
        const targetCode =
          res.barcodes.find((c) => c.format === BarcodeFormat.DataMatrix) ||
          res.barcodes.find((c) => c.format === BarcodeFormat.Ean13) ||
          res.barcodes[0];

        options?.onSuccess?.({
          payload: targetCode.displayValue,
          type: normalizeScanFormat(targetCode.format),
        });
        await stopCurrentScan();
      }
    });

    await BarcodeScanner.startScan({
      formats: [
        BarcodeFormat.Ean13,
        BarcodeFormat.Ean8,
        BarcodeFormat.DataMatrix,
      ],
    });

    document.body.classList.add('hide-bg');
  };

  const startWebScan = async (stopCurrentScan: () => Promise<void>) => {
    const { Html5Qrcode, Html5QrcodeSupportedFormats } =
      await import('html5-qrcode');

    const html5QrCode = new Html5Qrcode(scannerId, {
      formatsToSupport: [
        Html5QrcodeSupportedFormats.EAN_13,
        Html5QrcodeSupportedFormats.EAN_8,
        Html5QrcodeSupportedFormats.DATA_MATRIX,
      ],
      verbose: false,
    });

    webScannerRef.current = html5QrCode;

    await html5QrCode.start(
      { facingMode: 'environment' },
      {
        fps: 10,
        qrbox: (viewfinderWidth, viewfinderHeight) => {
          const size = Math.min(viewfinderWidth, viewfinderHeight);
          return { width: size, height: size };
        },
        aspectRatio: 1.0,
      },
      (payload, details) => {
        options?.onSuccess?.({
          payload,
          type: normalizeScanFormat(details.result.format),
        });
        stopCurrentScan();
      },
      () => {}
    );
  };

  const stopScan = async () => {
    if (!isScanning || !isInitialized.current) return;

    try {
      if (Capacitor.isNativePlatform()) {
        await stopNativeScan();
      } else {
        await stopWebScan();
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error instanceof Error ? error.message : 'Ошибка при остановке сканнера'
      );
    } finally {
      setIsScanning(false);
      isInitialized.current = false;
    }
  };

  const startScan = async () => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    try {
      if (Capacitor.isNativePlatform()) {
        await startNativeScan(stopScan);
      } else {
        await startWebScan(stopScan);
      }
      setIsScanning(true);
    } catch (error) {
      console.log(error);

      const message =
        error instanceof Error ? error.message : 'Ошибка при запуске сканнера';
      toast.error(message);
      options?.onError?.(new Error(message));
      await stopScan();
    }
  };

  useEffect(() => {
    return () => {
      stopScan();
    };
  }, [stopScan]);

  return { startScan, stopScan, isScanning, scannerId };
};
