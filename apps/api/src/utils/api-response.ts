import type { ApiResponse } from "@repo/types";
import type { PaginatedResult } from "./pagination";

export function success<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
  };
}

export function error(errorMessage: string, _statusCode?: number): ApiResponse {
  return {
    success: false,
    error: errorMessage,
  };
}

export function paginated<T>(
  data: T[],
  total: number,
  page: number,
  limit: number
): PaginatedResult<T> {
  return {
    success: true,
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}
