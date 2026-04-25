import type { MessageResponse } from '@/shared/types';
import type { ExcludedProduct } from '../types';

// request null
export type GetExcludedProductsResponse = ExcludedProduct[];

export type AddExcludedProductRequest = {
  id: string;
  reason: number;
};
export type AddExcludedProductResponse = MessageResponse;

export type DeleteExcludedProductsRequest = {
  id: string;
};
export type DeleteExcludedProductsResponse = MessageResponse;
