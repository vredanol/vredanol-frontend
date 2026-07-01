import { getRouteApi } from '@tanstack/react-router';
import { ScanIdleView, ScanResultView } from './ui';

const routeApi = getRouteApi('/_protected/scan/');

export const Scan = () => {
  const { showResult } = routeApi.useSearch();

  return showResult ? <ScanResultView /> : <ScanIdleView />;
};
