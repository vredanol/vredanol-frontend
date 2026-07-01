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
  type GetScansHistoryParams,
  type DeleteScansHistoryRequest,
  type DeleteScansHistoryResponse,
  useScansHistoryQuery,
  useDeleteScansHistoryMutation,
} from './api';

export {
  productsHistoryMockHandlers,
  createMockHistoryProduct,
  createMockHistoryProductScan,
} from './mock';

export {
  HistoryProductCard,
  ProductsHistoryGroup,
  ProductsHistoryList,
  ProductsHistoryDraft,
  HistoryTabItems,
  HistoryGroupBackButton,
  SkeletonProductsGroup,
} from './ui';

export type { HistoryProduct, HistoryProductScan } from './types';

export {
  useHistorySelectionStore,
  useProductsHistoryDraftStore,
  type HistoryDraftState,
} from './model';

export {
  useActiveHistoryGroup,
  useHistoryDraftSubmit,
  useFilteredHistoryGroups,
  useProductsHistoryActions,
} from './hooks';
