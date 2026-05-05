export {
  type GetProductsHistoryParams,
  type GetProductsHistoryResponse,
  type AddProductsHistoryRequest,
  type AddProductsHistoryResponse,
  type ReplaceProductsHistoryRequest,
  type ReplaceProductsHistoryResponse,
  type DeleteProductsHistoryRequest,
  type DeleteProductsHistoryResponse,
  useProductsHistoryQuery,
  useAddProductsHistoryMutation,
  useReplaceProductsHistoryMutation,
  useDeleteProductsHistoryMutation,
  type GetScansHistoryResponse,
  type DeleteScansHistoryRequest,
  type DeleteScansHistoryResponse,
  useScansHistoryQuery,
  useDeleteScansHistoryMutation,
} from './api';

export {
  productsHistoryMockHandlers,
  createMockHistoryProduct,
  createMockScanHistoryProduct,
} from './mock';

export {
  HistoryProductCard,
  ProductsHistoryGroup,
  ProductsHistoryList,
  ProductsHistoryDraft,
  HistoryTabItems,
  HistoryGroupBackButton,
} from './ui';

export type { HistoryProduct, ScanHistoryProduct } from './types';

export {
  useHistorySelectionStore,
  useProductsHistoryDraftStore,
  type HistoryDraftState,
} from './model';

export {
  useActiveHistoryGroup,
  useHistoryDraftSubmit,
  useFilteredHistoryGroups,
} from './hooks';
