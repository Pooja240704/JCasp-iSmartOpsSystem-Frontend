/**
 * Server-side Authentication Utilities
 * Used in middleware and server-side functions
 */

import { API_CONFIG } from './services/api-config';
import { User } from '@/types/user';

export interface TokenValidationResult {
  isValid: boolean;
  user?: User;
  error?: string;
}

/**
 * Validate JWT token with backend API using verify-token endpoint
 */
export async function validateToken(token: string): Promise<TokenValidationResult> {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}auth/verify-token`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      // Add timeout
      signal: AbortSignal.timeout(API_CONFIG.timeout),
    });

    if (response.ok) {
      const tokenData = await response.json();

      if (tokenData.valid) {
        // Transform verify-token response to user object
        const user = {
          id: tokenData.user_id,
          email: tokenData.email,
          name: 'User', // We don't get name from verify-token
          role: tokenData.role_code.toLowerCase(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        return {
          isValid: true,
          user: user,
        };
      } else {
        return {
          isValid: false,
          error: 'Token validation failed',
        };
      }
    } else if (response.status === 401) {
      return {
        isValid: false,
        error: 'Token expired or invalid',
      };
    } else {
      return {
        isValid: false,
        error: `API error: ${response.status}`,
      };
    }
  } catch (error) {
    console.error('Token validation error:', error);
    return {
      isValid: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}

/**
 * Refresh token with backend API
 */
export async function refreshToken(refreshToken: string): Promise<TokenValidationResult> {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
      signal: AbortSignal.timeout(API_CONFIG.timeout),
    });

    if (response.ok) {
      const data = await response.json();
      return {
        isValid: true,
        user: data.user,
      };
    } else {
      return {
        isValid: false,
        error: 'Failed to refresh token',
      };
    }
  } catch (error) {
    console.error('Token refresh error:', error);
    return {
      isValid: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}
