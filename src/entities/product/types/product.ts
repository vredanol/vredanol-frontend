export type ProductUnit = 'quantity' | 'gram' | 'ml';

export type Product = {
  id: number;
  name: string;
  category: string;
  image: string;
  unit: ProductUnit;
  calories: number;
};

export type ProductFilters = { name: string; category?: string };

export type ProductScan = Product & {
  scanId: number;
  scannedAt: string;
  isExcluded: boolean;
};
