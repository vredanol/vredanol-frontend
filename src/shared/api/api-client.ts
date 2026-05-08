import { joinPaths } from '../lib/utils';
import type { ApiResponse, HTTPMethod } from '../types';
import { API_ENDPOINTS, API_URL } from './const';

// prevent multiple refreshing
let isRefreshing = false;
let failedQueue: Array<(err?: Error) => void> = [];

const processQueue = (error?: Error) => {
  failedQueue.forEach((callback) => callback(error));
  failedQueue = [];
};

export const apiClient = async <T>(
  endpoint: string,
  {
    params,
    ...options
  }: RequestInit & { method: HTTPMethod; params?: Record<string, string> }
): Promise<T> => {
  let url = joinPaths(API_URL, endpoint);

  if (params) {
    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        if (Array.isArray(value)) {
          value.forEach((val) => searchParams.append(key, String(val)));
        } else {
          searchParams.append(key, String(value));
        }
      }
    });

    const queryString = searchParams.toString();
    if (queryString) {
      url += (url.includes('?') ? '&' : '?') + queryString;
    }
  }

  const targetFetch = async () =>
    fetch(url, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

  let response = await targetFetch();

  // refresh if unauthorized
  if (response.status === 401 && !url.includes(API_ENDPOINTS.AUTH.REFRESH)) {
    if (!isRefreshing) {
      isRefreshing = true;

      try {
        const refreshRes = await fetch(
          joinPaths(API_URL, API_ENDPOINTS.AUTH.REFRESH),
          {
            method: 'POST',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (!refreshRes.ok) {
          throw new Error('Refresh failed');
        }

        isRefreshing = false;
        processQueue();

        response = await targetFetch();
      } catch (error) {
        isRefreshing = false;
        processQueue(error as Error);
      }
    } else {
      await new Promise<void>((resolve, reject) => {
        failedQueue.push((err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        });
      });

      response = await targetFetch();
    }
  }

  const result = (await response.json()) as ApiResponse<T>;

  const hasError =
    result !== null && typeof result === 'object' && 'error' in result;
  if (hasError || !response.ok) {
    throw new Error(hasError ? result.error : 'Ошибка при выполнении запроса');
  }

  return result;
};
