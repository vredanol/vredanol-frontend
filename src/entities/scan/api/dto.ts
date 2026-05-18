import type { ProductScan } from '@/entities/product';
import type { ScanFormat } from '../types';

export type ProductScanResult = (ProductScan & { description: string }) | null;

export type ScanRequest = {
  payload: string;
  type: ScanFormat;
};

export type ScanRecognizeRequest = {
  image: File;
};
