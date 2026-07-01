import type { HistoryProduct } from './history-product';
import type { HistoryProductScan } from './scan-history-product';

export type AnyHistoryProduct = HistoryProduct | HistoryProductScan;

export type { HistoryProduct, HistoryProductScan };
