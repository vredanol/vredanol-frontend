import { getRouteApi } from '@tanstack/react-router';
import { ScanIdleView, ScanResultView } from './ui';

const routeApi = getRouteApi('/_protected/scan/');

export const Scan = () => {
  const { showResult } = routeApi.useSearch();

  // TODO reset scanner on add - или произойдет useEffect
  // TODO modal on addToHistory, counter. можно вынести тот каунтер и ту штуку в модалку с датой и временем
  // TODO isCapacitor

  return showResult ? <ScanResultView /> : <ScanIdleView />;
};
