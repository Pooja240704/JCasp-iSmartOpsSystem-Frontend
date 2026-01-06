/**
 * Authentication API Service
 */

import { httpClient } from './http-client';
import { API_ENDPOINTS } from './api-config';
import { User } from '@/types/user';
import { LoginCredentials, RegisterData, LoginApiResponse, VerifyTokenApiResponse } from '@/types/auth';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'user';
}

export interface AuthApiResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

/**
 * Authentication Service
 */
export class AuthService {
  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<AuthApiResponse> {
    // Only send email and password to the API (role is used client-side only)
    const { email, password } = credentials;
    const response = await httpClient.post<LoginApiResponse>(
      API_ENDPOINTS.auth.login,
      { email, password }
    );

    // Handle both wrapped and unwrapped API responses
    let apiData: any;
    if (response.success && response.data) {
      // Wrapped response format
      apiData = response.data;
    } else if (response && typeof response === 'object' && 'access_token' in response) {
      // Direct FastAPI response format
      apiData = response;
    } else {
      throw new Error(response?.message || 'Login failed');
    }

    // Validate required fields
    if (!apiData.access_token || !apiData.user_id || !apiData.email) {
      throw new Error('Invalid login response from server');
    }

    // Transform API response to expected format
    const transformedResponse: AuthApiResponse = {
      user: {
        id: apiData.user_id,
        email: apiData.email,
        name: `${apiData.first_name || ''} ${apiData.last_name || ''}`.trim() || 'User',
        role: apiData.role_code.toLowerCase() as any, // Convert ADMIN to admin, etc.
        createdAt: new Date(), // API doesn't provide these, set current date
        updatedAt: new Date(),
      },
      token: apiData.access_token,
    };

    return transformedResponse;
  }

  /**
   * Register new user
   */
  async register(data: RegisterData): Promise<AuthApiResponse> {
    const response = await httpClient.post<AuthApiResponse>(
      API_ENDPOINTS.auth.register,
      data
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Registration failed');
    }

    return response.data;
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    const response = await httpClient.post(API_ENDPOINTS.auth.logout);

    if (!response.success) {
      throw new Error(response.message || 'Logout failed');
    }
  }

  /**
   * Get current user profile using verify-token endpoint
   */
  async getCurrentUser(): Promise<User> {
    const response = await httpClient.post(API_ENDPOINTS.auth.verifyToken, {});

    // Handle both wrapped and unwrapped API responses
    let tokenData: any;
    if (response.success && response.data) {
      // Wrapped response format
      tokenData = response.data;
    } else if (response && typeof response === 'object' && 'valid' in response) {
      // Direct FastAPI response format
      tokenData = response;
    } else {
      throw new Error(response?.message || 'Failed to get user profile');
    }

    if (!tokenData.valid) {
      throw new Error('Invalid token');
    }

    // Get stored user data from localStorage (which has first_name, last_name from login)
    const storedUserStr = localStorage.getItem('user');
    let user: User;

    if (storedUserStr) {
      const storedUser = JSON.parse(storedUserStr);
      user = {
        id: tokenData.user_id,
        email: tokenData.email,
        name: storedUser.name || `${storedUser.first_name || ''} ${storedUser.last_name || ''}`.trim(),
        role: tokenData.role_code.toLowerCase() as any,
        createdAt: storedUser.createdAt || new Date(),
        updatedAt: storedUser.updatedAt || new Date(),
      };
    } else {
      // Fallback if no stored data
      user = {
        id: tokenData.user_id,
        email: tokenData.email,
        name: 'User',
        role: tokenData.role_code.toLowerCase() as any,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    return user;
  }

  /**
   * Refresh authentication token
   */
  async refreshToken(): Promise<AuthApiResponse> {
    const response = await httpClient.post<AuthApiResponse>(
      API_ENDPOINTS.auth.refresh
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Token refresh failed');
    }

    return response.data;
  }

  /**
   * Validate token
   */
  async validateToken(): Promise<boolean> {
    try {
      const response = await httpClient.get(API_ENDPOINTS.auth.me);
      return response.success;
    } catch {
      return false;
    }
  }

  /**
   * Verify token and get user info
   */
  async verifyToken(token?: string): Promise<VerifyTokenApiResponse> {
    const response = await httpClient.post<VerifyTokenApiResponse>(
      API_ENDPOINTS.auth.verifyToken,
      {}, // Empty object instead of undefined
      token ? { 'Authorization': `Bearer ${token}` } : undefined
    );

    if (!response.success || !response.data) {
      throw new Error(response.message || 'Token verification failed');
    }

    return response.data;
  }

  /**
   * Set password for new employee using token
   */
  async setPassword(token: string, password: string, confirmPassword: string): Promise<void> {
    try {
      const response = await httpClient.post(
        API_ENDPOINTS.auth.setPassword,
        {
          token,
          password,
          confirm_password: confirmPassword,
        }
      );

      // For set-password API, success is indicated by no exception being thrown
      // The httpClient will throw an ApiError for non-2xx responses
      // If we get here, the request was successful
      return;
    } catch (error) {
      // Re-throw with a more user-friendly message
      if (error instanceof Error) {
        // If it's an ApiError, it will have the proper message from the API
        throw error;
      }
      throw new Error('Failed to set password');
    }
  }

  /**
   * Request password reset
   */
  async resetPasswordRequest(email: string): Promise<void> {
    try {
      const response = await httpClient.post(
        API_ENDPOINTS.auth.resetPasswordRequest,
        { email }
      );

      // For reset-password-request API, success is indicated by no exception being thrown
      // The httpClient will throw an ApiError for non-2xx responses
      // If we get here, the request was successful
      return;
    } catch (error) {
      // Re-throw with a more user-friendly message
      if (error instanceof Error) {
        // If it's an ApiError, it will have the proper message from the API
        throw error;
      }
      throw new Error('Failed to request password reset');
    }
  }

  /**
   * Reset password using token
   */
  async resetPasswordConfirm(token: string, newPassword: string, confirmPassword: string): Promise<void> {
    try {
      const response = await httpClient.post(
        API_ENDPOINTS.auth.resetPasswordConfirm,
        {
          token,
          new_password: newPassword,
          confirm_password: confirmPassword,
        }
      );

      // For reset-password-confirm API, success is indicated by no exception being thrown
      // The httpClient will throw an ApiError for non-2xx responses
      // If we get here, the request was successful
      return;
    } catch (error) {
      // Re-throw with a more user-friendly message
      if (error instanceof Error) {
        // If it's an ApiError, it will have the proper message from the API
        throw error;
      }
      throw new Error('Failed to reset password');
    }
  }
}

// Export singleton instance
export const authService = new AuthService();
