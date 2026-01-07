/**
 * HTTP Client with Authentication and Error Handling
 */

import { API_CONFIG, ApiResponse, HTTP_STATUS } from './api-config';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'ApiError';

    // Ensure proper prototype chain
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export class HttpClient {
  private baseURL: string;
  private timeout: number;
  private enableLogging: boolean;

  constructor() {
    this.baseURL = API_CONFIG.baseURL;
    this.timeout = API_CONFIG.timeout;
    this.enableLogging = API_CONFIG.enableLogging;
  }

  /**
   * Get authorization headers
   */
  private getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Get token from localStorage (client-side)
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  /**
   * Handle API response
   */
  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    // Handle 204 No Content responses (successful DELETE operations)
    if (response.status === 204) {
      return { success: true, data: null as T };
    }

    const contentType = response.headers.get('content-type');

    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();

      if (!response.ok) {
        // Handle authentication errors - don't redirect on login page
        if (response.status === HTTP_STATUS.UNAUTHORIZED) {
          if (typeof window !== 'undefined') {
            // Only redirect if we're not already on the login page
            if (!window.location.pathname.includes('/login')) {
              // Clear auth data and redirect to login
              localStorage.removeItem('auth_token');
              localStorage.removeItem('user');
              window.location.href = '/login';
            }
            // If we're on login page, just throw the error (don't redirect)
          }
        }

        throw new ApiError(
          response.status,
          data.detail || data.message || data.error || 'An error occurred',
          data
        );
      }

      return data;
    } else {
      // Handle non-JSON responses
      if (!response.ok) {
        const text = await response.text();
        throw new ApiError(response.status, text || 'An error occurred');
      }

      return { success: true, data: await response.text() as T };
    }
  }

  /**
   * Build URL with query parameters
   */
  private buildUrl(endpoint: string, params?: Record<string, unknown>): string {
    // Remove trailing slash from baseURL and leading slash from endpoint to avoid double slashes
    const base = this.baseURL.endsWith('/') ? this.baseURL.slice(0, -1) : this.baseURL;
    const path = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
    const url = new URL(path, base + '/');

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }


  /**
   * Make HTTP request with timeout
   */
  private async request<T>(
    method: string,
    endpoint: string,
    data?: Record<string, unknown>,
    params?: Record<string, unknown>,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponse<T>> {
    const url = this.buildUrl(endpoint, params);
    const headers = { ...this.getAuthHeaders(), ...customHeaders };


    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal,
        redirect: 'follow', // Explicitly follow redirects
      });

      clearTimeout(timeoutId);

      const result = await this.handleResponse<T>(response);

      return result;
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof ApiError) {
        throw error;
      }

      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new ApiError(408, 'Request timeout');
        }
        throw new ApiError(0, error.message);
      }

      throw new ApiError(0, 'Network error');
    }
  }

  /**
   * HTTP Methods
   */
  async get<T>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    return this.request<T>('GET', endpoint, undefined, params);
  }

  async post<T>(endpoint: string, data?: Record<string, unknown>, customHeaders?: Record<string, string>): Promise<ApiResponse<T>> {
    return this.request<T>('POST', endpoint, data, undefined, customHeaders);
  }

  async put<T>(endpoint: string, data?: Record<string, unknown>): Promise<ApiResponse<T>> {
    return this.request<T>('PUT', endpoint, data);
  }

  async patch<T>(endpoint: string, data?: Record<string, unknown>): Promise<ApiResponse<T>> {
    return this.request<T>('PATCH', endpoint, data);
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', endpoint);
  }
}

// Export singleton instance
export const httpClient = new HttpClient();
