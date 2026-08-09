import type { ApiError, ApiResponse, PaginatedResponse } from '../interfaces/api.js';
import { ERROR_CODES } from '../constants/index.js';

export function ok<T>(data: T, meta?: Record<string, unknown>): ApiResponse<T> {
  return { success: true, data, meta };
}

export function fail(
  code: string,
  message: string,
  statusCode: number,
  details?: ApiError['details'],
): ApiResponse<never> {
  return {
    success: false,
    error: { code, message, statusCode, details },
  };
}

export function paginate<T>(
  data: T[],
  page: number,
  limit: number,
  total: number,
): PaginatedResponse<T> {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
}

export function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    'message' in value &&
    'statusCode' in value
  );
}

export { ERROR_CODES };
