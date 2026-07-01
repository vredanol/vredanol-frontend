import type { MessageResponse } from '@/shared/types';
import type { ExcludedProduct } from '../types';

// request null
export type GetExcludedProductsResponse = ExcludedProduct[];

export type AddExcludedProductRequest = {
  id: number;
  reason: number;
};
export type AddExcludedProductResponse = MessageResponse;

export type DeleteExcludedProductsRequest = {
  id: number;
};
export type DeleteExcludedProductsResponse = MessageResponse;
