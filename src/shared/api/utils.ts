import {
  delay,
  http,
  HttpResponse,
  type RequestHandler,
  type JsonBodyType,
} from 'msw';
import { API_URL } from './const';
import { joinPaths } from '../lib/utils';

const mockifyEndpoint = (endpoint: string) => joinPaths(API_URL, endpoint);

type MockRouteOptions<T> = {
  method: HttpMethod;
  endpoint: string;
  dataFactory: () => T;
};

type MockResponseOptions = {
  forceError?: boolean;
  errorMessage?: string;
  delayMs?: number;
  status?: number;
};

type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';

const withMockResponse = async <T>(
  dataFactory: () => T,
  options?: MockResponseOptions
) => {
  const {
    delayMs = 2000,
    status = 200,
    forceError = false,
    errorMessage = 'Mocked Error',
  } = options || {};

  await delay(delayMs);

  if (forceError) {
    return HttpResponse.json(
      { error: errorMessage },
      { status: options?.status || 400 }
    );
  }

  return HttpResponse.json({ data: dataFactory() as JsonBodyType, status });
};

export const createMockRoute = <T>({
  method,
  endpoint,
  dataFactory,
  ...options
}: MockRouteOptions<T> & MockResponseOptions): RequestHandler => {
  const mswMethod = http[method];

  return mswMethod(mockifyEndpoint(endpoint), () =>
    withMockResponse(dataFactory, options)
  );
};
