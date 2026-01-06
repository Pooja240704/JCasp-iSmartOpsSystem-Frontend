/**
 * Authentication Utilities
 */

import { User } from '@/types/user';
import { LoginCredentials, RegisterData, AuthResponse } from '@/types/auth';
import { authService } from './services';

/**
 * Login user
 */
export async function login(
  credentials: LoginCredentials
): Promise<AuthResponse> {
  try {
    const response = await authService.login(credentials);
    return {
      user: response.user,
      token: response.token,
    };
    } catch (error) {
      throw error;
    }
}

/**
 * Register new user
 */
export async function register(data: RegisterData): Promise<AuthResponse> {
  try {
    const response = await authService.register(data);
    return {
      user: response.user,
      token: response.token,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  try {
    // Try to logout from API
    await authService.logout();
  } catch (error) {
    // Continue with local cleanup even if API fails
  }

  // Clear local storage/session
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  }
}

/**
 * Get current user from token
 */
export async function getCurrentUser(): Promise<User | null> {
  // Check if we have a token
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token');
    if (!token) return null;

    try {
      // Try to get user from API
      const user = await authService.getCurrentUser();
      // Update localStorage with fresh data
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error) {
      // Fallback to localStorage if API fails
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          // Ensure dates are properly parsed
          if (user.createdAt) user.createdAt = new Date(user.createdAt);
          if (user.updatedAt) user.updatedAt = new Date(user.updatedAt);
          return user;
        } catch (error) {
          console.error('Error parsing user from localStorage:', error);
          return null;
        }
      }
    }
  }
  return null;
}

/**
 * Store auth data in localStorage
 */
export function storeAuthData(authResponse: AuthResponse): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', authResponse.token);
    localStorage.setItem('user', JSON.stringify(authResponse.user));
  }
}

/**
 * Clear auth data from localStorage
 */
export function clearAuthData(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  }
}

