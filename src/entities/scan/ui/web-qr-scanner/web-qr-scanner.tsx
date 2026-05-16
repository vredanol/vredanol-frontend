import type { WebQrScannerProps } from './web-qr-scanner.types';
import { useEffect } from 'react';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { toast } from '@/shared/ui/kit';
import { ScannerAngles } from '@/shared/ui';

export const WebQrScanner = ({
  onSuccess,
  onError,
  ...props
}: WebQrScannerProps) => {
  useEffect(() => {
    const scannerId = 'food-barcode-reader';
    let html5QrCode: Html5Qrcode;

    const startScanner = async () => {
      try {
        html5QrCode = new Html5Qrcode(scannerId, {
          formatsToSupport: [
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.DATA_MATRIX,
          ],
          verbose: false,
          // useBarCodeDetectorIfSupported: true,
        });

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
          (decodedText) => {
            console.log('Штрихкод найден:', decodedText);
            toast.success(decodedText);
            onSuccess?.(decodedText);
            html5QrCode.stop();
          },
          () => {} // on scan error
        );
      } catch (err) {
        onError?.(err instanceof Error ? err : new Error('Ошибка камеры'));
        console.error('Ошибка камеры:', err);
      }
    };
    startScanner();

    return () => {
      if (html5QrCode.isScanning) {
        html5QrCode
          .stop()
          .then(() => {
            html5QrCode.clear();
          })
          .catch((err) => console.error('Ошибка при остановке:', err));
      }
    };
  }, []);

  return (
    <div {...props}>
      <div className="text-background relative aspect-square w-full overflow-hidden">
        <div id="food-barcode-reader" className="aspect-square w-full" />
        <ScannerAngles /> // TODO надо всегда показывать
      </div>
    </div>
  );
};
