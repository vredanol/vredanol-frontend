import type { ProductScanResult } from '@/entities/scan';

export type SimilarProductsDialogProps = {
  products: ProductScanResult[] | null;
  onClose: () => void;
  onRetry: () => void;
};
