/**
 * Global Error Handler for API Services
 */

import { ApiError } from './http-client';

export interface ErrorResponse {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}

/**
 * Handle API errors and return user-friendly messages
 */
export function handleApiError(error: unknown): ErrorResponse {
  if (error instanceof ApiError) {
    switch (error.status) {
      case 400:
        return {
          message: 'Invalid request. Please check your input.',
          code: 'BAD_REQUEST',
          details: error.data,
        };

      case 401:
        return {
          message: 'Your session has expired. Please log in again.',
          code: 'UNAUTHORIZED',
        };

      case 403:
        return {
          message: 'You do not have permission to perform this action.',
          code: 'FORBIDDEN',
        };

      case 404:
        return {
          message: 'The requested resource was not found.',
          code: 'NOT_FOUND',
        };

      case 409:
        return {
          message: 'This action conflicts with existing data.',
          code: 'CONFLICT',
          details: error.data,
        };

      case 422:
        return {
          message: 'Validation failed. Please check your input.',
          code: 'VALIDATION_ERROR',
          details: error.data,
        };

      case 429:
        return {
          message: 'Too many requests. Please try again later.',
          code: 'RATE_LIMITED',
        };

      case 500:
        return {
          message: 'Internal server error. Please try again later.',
          code: 'INTERNAL_ERROR',
        };

      default:
        return {
          message: error.message || 'An unexpected error occurred.',
          code: 'UNKNOWN_ERROR',
        };
    }
  }

  if (error instanceof Error) {
    // Network errors or other JavaScript errors
    if (error.message.includes('fetch')) {
      return {
        message: 'Network error. Please check your connection and try again.',
        code: 'NETWORK_ERROR',
      };
    }

    return {
      message: error.message,
      code: 'GENERIC_ERROR',
    };
  }

  return {
    message: 'An unexpected error occurred.',
    code: 'UNKNOWN_ERROR',
  };
}

/**
 * Show user-friendly error message
 */
export function getErrorMessage(error: unknown): string {
  const errorResponse = handleApiError(error);
  return errorResponse.message;
}

/**
 * Check if error is authentication-related
 */
export function isAuthError(error: unknown): boolean {
  if (error instanceof ApiError) {
    return error.status === 401 || error.status === 403;
  }
  return false;
}

/**
 * Check if error is network-related
 */
export function isNetworkError(error: unknown): boolean {
  if (error instanceof Error) {
    return error.message.includes('fetch') || error.message.includes('Network');
  }
  return false;
}

/**
 * Check if error is validation-related
 */
export function isValidationError(error: unknown): boolean {
  if (error instanceof ApiError) {
    return error.status === 400 || error.status === 422;
  }
  return false;
}

/**
 * Retry failed requests
 */
export async function retryRequest<T>(
  requestFn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error;

      // Don't retry on authentication or validation errors
      if (isAuthError(error) || isValidationError(error)) {
        throw error;
      }

      // Don't retry on the last attempt
      if (attempt === maxRetries) {
        break;
      }

      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay * attempt));
    }
  }

  throw lastError;
}
