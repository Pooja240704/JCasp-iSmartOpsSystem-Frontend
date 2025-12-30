/**
 * Authentication Types and Interfaces
 */

import { User } from './user';
import { UserRole } from './rbac';

export interface LoginCredentials {
  email: string;
  password: string;
  role?: 'admin' | 'user'; // For testing purposes
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role?: UserRole;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

