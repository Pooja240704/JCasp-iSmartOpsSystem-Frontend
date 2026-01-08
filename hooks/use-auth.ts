/**
 * Authentication Hook
 * OPTIMIZED: Reads cookie/localStorage immediately for instant response (Vite-like speed)
 */

'use client';

import { useState, useEffect } from 'react';
import { AuthState } from '@/types/auth';
import { getCurrentUser, logout as logoutUser } from '@/lib/auth';
import { User } from '@/types/user';

// Helper to get cookie value (instant, no API call)
function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
}

// Get initial user from cookie/localStorage (instant, synchronous)
function getInitialUser(): User | null {
  if (typeof window === 'undefined') return null;
  
  // Try localStorage first (fastest, most complete data)
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      if (user.createdAt) user.createdAt = new Date(user.createdAt);
      if (user.updatedAt) user.updatedAt = new Date(user.updatedAt);
      return user;
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
    }
  }
  
  // Fallback to cookie role (middleware sets this, instant read)
  const role = getCookie('user_role') as 'admin' | 'user' | null;
  if (role) {
    // Create minimal user object from cookie for instant access
    return {
      id: '',
      email: '',
      name: 'User',
      role: role,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
  
  return null;
}

export function useAuth() {
  // Initialize with cookie/localStorage data immediately (NO LOADING STATE)
  // This gives instant response like Vite
  const [authState, setAuthState] = useState<AuthState>(() => {
    const initialUser = getInitialUser();
    return {
      user: initialUser,
      isAuthenticated: !!initialUser,
      isLoading: false, // Start as NOT loading since we have cookie data
    };
  });

  // Refresh user data from API in background (non-blocking)
  useEffect(() => {
    const refreshAuth = async () => {
      try {
        const user = await getCurrentUser();
        setAuthState({
          user,
          isAuthenticated: !!user,
          isLoading: false,
        });
      } catch (error) {
        console.error('Auth refresh failed:', error);
        // Don't clear user if API fails - keep cookie/localStorage data
        // This ensures we always have something to show
        setAuthState((prev) => ({
          ...prev,
          isLoading: false,
        }));
      }
    };

    // Only refresh if we don't have localStorage user (to avoid unnecessary API calls)
    // If we have localStorage user, it's already fresh enough
    if (!localStorage.getItem('user')) {
      refreshAuth();
    }
  }, []);

  const logout = async () => {
    try {
      await logoutUser();
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return {
    ...authState,
    logout,
    refresh: async () => {
      try {
        const user = await getCurrentUser();
        setAuthState({
          user,
          isAuthenticated: !!user,
          isLoading: false,
        });
      } catch (error) {
        console.error('Auth refresh failed:', error);
      }
    },
  };
}

