export type ProductDegree = 'quantity' | 'gram' | 'ml';

export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  degree: ProductDegree;
  calories: number;
};

export type ProductFilters = { name: string; category?: string };
