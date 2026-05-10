export type ProductUnit = 'quantity' | 'gram' | 'ml';

export type Product = {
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
  proteins: number;
  fats: number;
  carbohydrates: number;
  vitamins: Vitamin[];
  description: string;
  ingridients: string[];
  benefits: { title: string; description: string }[];
  risks: string[];
};

export type Vitamin = { name: string; value: number };
