import type { Product } from '@/entities/product';

export type ScanHistoryProduct = Product & {
  scanId: string;
  value: number;
  scannedAt: string; // ISOdate
  isAdded: boolean;
  isRemoved: boolean;
  addedAt?: string;
};
