import type { HistoryProduct } from './history-product';
import type { ScanHistoryProduct } from './scan-history-product';

export type AnyHistoryProduct = HistoryProduct | ScanHistoryProduct;

export type { HistoryProduct, ScanHistoryProduct };
