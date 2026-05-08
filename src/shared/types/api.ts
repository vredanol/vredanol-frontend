export type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type ApiError = {
  error: string;
};

export type ApiResponse<T = null> = T | ApiError;

export type MessageResponse = {
  message: string;
};
