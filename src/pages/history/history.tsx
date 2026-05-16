import { getRouteApi } from '@tanstack/react-router';
import {
  ProductsHistoryIdleView,
  ProductsHistoryAddView,
  ProductsHistoryReplaceView,
  ProductsHistoryDeleteView,
  ScansHistoryIdleView,
  ScansHistoryDeleteView,
  ScansHistoryAddView,
} from './ui';

const routeApi = getRouteApi('/_protected/history/');

export const History = () => {
  const { tab = 'products', action } = routeApi.useSearch();

  if (tab === 'products') {
    switch (action) {
      case 'add':
        return <ProductsHistoryAddView />;
      case 'replace':
        return <ProductsHistoryReplaceView />;
      case 'delete':
        return <ProductsHistoryDeleteView />;
      default:
        return <ProductsHistoryIdleView />;
    }
  }

  switch (action) {
    case 'delete':
      return <ScansHistoryDeleteView />;
    case 'add':
      return <ScansHistoryAddView />;
    default:
      return <ScansHistoryIdleView />;
  }
};
