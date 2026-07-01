import type { MessageResponse } from '@/shared/types';
import type { HistoryProduct, HistoryProductScan } from '../types';

// GET /me/history/products
export type GetProductsHistoryParams = {
  from?: string;
  to?: string;
};
export type GetProductsHistoryResponse = HistoryProduct[];

// POST /me/history/products
export type AddProductsHistoryRequest = {
  productId: number;
  value: number;
  consumedAt: string;
  scanId?: number;
}[];

export type AddProductsHistoryResponse = MessageResponse;

// POST /me/history/products/{historyId}/replace
export type ReplaceProductsHistoryRequest =
  | {
      productId: number;
      value: number;
      consumedAt: string;
    }[]
  | null;
export type ReplaceProductsHistoryResponse = MessageResponse;

// DELETE /me/history/products
export type DeleteProductsHistoryRequest = number[];
export type DeleteProductsHistoryResponse = MessageResponse;

// GET /me/history/scans
export type GetScansHistoryParams = {
  from?: string;
  to?: string;
};
export type GetScansHistoryResponse = HistoryProductScan[];

// DELETE /me/history/scans
export type DeleteScansHistoryRequest = number[];
export type DeleteScansHistoryResponse = MessageResponse;
