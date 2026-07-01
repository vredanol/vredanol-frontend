import type { Product } from '../../types';

export type GetProductsCatalogParams = {
  name: string;
};
export type GetProductsCatalogResponse = Product[];
