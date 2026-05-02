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
} from './api';

export { productsHistoryMockHandlers, createMockHistoryProduct } from './mock';

export {
  HistoryProductCard,
  ProductsHistoryGroup,
  ProductsHistoryList,
  ProductsHistoryDraft,
} from './ui';

export type { HistoryProduct } from './types';

export { useProductsHistoryDraft, type HistoryDraftState } from './hooks';
