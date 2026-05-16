import type { ProductScan } from '@/entities/product';

export type ProductScanResult = (ProductScan & { description: string }) | null;

export type ScanRequest = {
  id: number;
};

export type ScanRecognizeRequest = {
  image: File;
};
