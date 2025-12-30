/**
 * Authentication Utilities
 */

import { User } from '@/types/user';
import { LoginCredentials, RegisterData, AuthResponse } from '@/types/auth';

/**
 * Mock authentication functions
 * Replace these with actual API calls to your backend
 */

/**
 * Login user
 */
export async function login(
  credentials: LoginCredentials
): Promise<AuthResponse> {
  // TODO: Replace with actual API call
  // const response = await fetch('/api/auth/login', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(credentials),
  // });
  // return response.json();

  // Mock implementation - use role from credentials for testing
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: {
          id: '1',
          email: credentials.email,
          name: credentials.role === 'admin' ? 'Admin User' : 'Regular User',
          role: credentials.role || 'user',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        token: 'mock-jwt-token',
      });
    }, 1000);
  });
}

/**
 * Register new user
 */
export async function register(data: RegisterData): Promise<AuthResponse> {
  // TODO: Replace with actual API call
  // const response = await fetch('/api/auth/register', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data),
  // });
  // return response.json();

  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: {
          id: '1',
          email: data.email,
          name: data.name,
          role: data.role || 'user',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        token: 'mock-jwt-token',
      });
    }, 1000);
  });
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  // TODO: Replace with actual API call
  // await fetch('/api/auth/logout', { method: 'POST' });
  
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
  // TODO: Replace with actual API call
  // const token = localStorage.getItem('auth_token');
  // if (!token) return null;
  // const response = await fetch('/api/auth/me', {
  //   headers: { Authorization: `Bearer ${token}` },
  // });
  // return response.json();

  // Mock implementation - retrieve from localStorage
  if (typeof window !== 'undefined') {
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

