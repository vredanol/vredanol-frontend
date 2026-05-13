import type { Nutritions } from '@/shared/types';

export type ProductUnit = 'quantity' | 'gram' | 'ml';

export type Product = Nutritions & {
  id: number;
  name: string;
  category: string;
  image: string;
  unit: ProductUnit;
  calories: number;
  hazardRate: number;
};

export type ProductFilters = { name: string; category?: string };

export type ProductScan = Product & {
  scanId: number;
  scannedAt: string;
  isExcluded: boolean;
};

export type DetailedProduct = Product & {
  isExcluded: boolean;
  vitamins: Vitamin[];
  description: string;
  ingridients: string[];
  benefits: { title: string; description: string }[];
  risks: string[];
};

export type Vitamin = { name: string; value: number };
