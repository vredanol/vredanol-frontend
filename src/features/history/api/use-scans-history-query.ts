import { useQuery } from '@tanstack/react-query';
import { API_ENDPOINTS, apiClient } from '@/shared/api';
import type {
  GetScansHistoryParams,
  GetScansHistoryResponse,
} from './history.dto';
import {
  SCANS_HISTORY_KEYS,
  SCANS_HISTORY_STALE_TIME,
} from '@/entities/history';

export const useScansHistoryQuery = (params: GetScansHistoryParams) => {
  return useQuery({
    queryKey: SCANS_HISTORY_KEYS.ME(params.from, params.to),
    queryFn: () =>
      apiClient<GetScansHistoryResponse>(API_ENDPOINTS.ME.HISTORY.SCANS, {
        method: 'GET',
        params,
      }),
    staleTime: SCANS_HISTORY_STALE_TIME.ME,
  });
};
