import type { MessageResponse } from '@/shared/types';
import type { HistoryProduct, ScanHistoryProduct } from '../types';

// GET /me/history/products
export type GetProductsHistoryParams = {
  from?: string;
  to?: string;
};

export type GetProductsHistoryResponse = HistoryProduct[];

// POST /me/history/products
export type AddProductsHistoryRequest = {
  productId: string;
  value: number;
  consumedAt: string;
}[];

export type AddProductsHistoryResponse = MessageResponse;

// POST /me/history/products/{historyId}/replace
export type ReplaceProductsHistoryRequest =
  | {
      productId: string;
      value: number;
      consumedAt: string;
    }[]
  | null;
export type ReplaceProductsHistoryResponse = MessageResponse;

// DELETE /me/history/products
export type DeleteProductsHistoryRequest = string[];
export type DeleteProductsHistoryResponse = MessageResponse;

// GET /me/history/scans
export type GetScansHistoryResponse = ScanHistoryProduct[];

// DELETE /me/history/scans
export type DeleteScansHistoryRequest = string[];
export type DeleteScansHistoryResponse = MessageResponse;
