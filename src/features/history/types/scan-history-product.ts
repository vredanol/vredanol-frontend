import type { Product } from '@/entities/product';

export type ScanHistoryProduct = Product & {
  scanId: number;
  value: number;
  scannedAt: string; // ISOdate
  isExcluded: boolean;
  addedAt?: string;
};
