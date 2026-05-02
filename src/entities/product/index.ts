export { productMockHandlers, createMockProduct } from './mock';
export type { Product, ProductDegree, ProductFilters } from './types';
export {
  type GetProductsCatalogParams,
  type GetProductsCatalogResponse,
  useProductsCatalogQuery,
} from './api';
export { ExcludeProductCard } from './ui';
export { PRODUCT_EXCLUDE_REASONS, PRODUCT_DEGREE_SETTINGS } from './const';
export { filterProducts } from './lib';
