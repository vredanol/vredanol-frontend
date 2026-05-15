import type { ProductScan } from '@/entities/product';

export type ProductScanResult = (ProductScan & { description: string }) | null;

export type ScanRequest = {
  id: string;
};

export type ScanRecognizeRequest = {
  qrCode: string;
};
