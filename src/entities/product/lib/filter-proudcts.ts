import type { ProductFilters } from '../types';

export const filterProducts = <T extends ProductFilters>(
  products: T[],
  filters: ProductFilters
) =>
  products.filter((product) => {
    const matchName = product.name
      .toLowerCase()
      .includes(filters.name.toLowerCase());
    const matchCategory = filters.category
      ? product.category === filters.category
      : true;

    return matchName && matchCategory;
  });
