/**
 * API Configuration
 */

export const API_CONFIG = {
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1',
  timeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000'),
  enableLogging: process.env.NEXT_PUBLIC_ENABLE_API_LOGGING === 'true',
};

/**
 * API Endpoints
 */
export const API_ENDPOINTS = {
  // Authentication
  auth: {
    login: 'auth/login',
    register: 'auth/register',
    logout: 'auth/logout',
    me: 'auth/verify-token',
    refresh: 'auth/refresh',
    verifyToken: 'auth/verify-token',
  },

  // Employees
  employees: {
    list: 'employees',
    create: 'employees',
    update: (id: string) => `employees/${id}`,
    delete: (id: string) => `employees/${id}`,
    getById: (id: string) => `employees/${id}`,
  },

  // Users
  users: {
    list: 'users',
    create: 'users',
    update: (id: string) => `users/${id}`,
    delete: (id: string) => `users/${id}`,
    getById: (id: string) => `users/${id}`,
  },

  // Roles
  roles: {
    list: 'roles',
    create: 'roles',
    update: (id: string) => `roles/${id}`,
    delete: (id: string) => `roles/${id}`,
    getById: (id: string) => `roles/${id}`,
  },

  // Analytics
  analytics: {
    dashboard: 'analytics/dashboard',
    reports: 'analytics/reports',
  },

  // Settings
  settings: {
    general: 'settings/general',
    security: 'settings/security',
  },
};

/**
 * HTTP Status Codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

/**
 * Common API Response Structure
 */
export interface ApiResponse<T = unknown> extends Record<string, unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
}

/**
 * Pagination Parameters
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Paginated Response
 */
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
