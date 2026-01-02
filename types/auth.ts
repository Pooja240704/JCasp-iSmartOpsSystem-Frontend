/**
 * Authentication Types and Interfaces
 */

import { User } from './user';
import { UserRole } from './rbac';

export interface LoginCredentials extends Record<string, unknown> {
  email: string;
  password: string;
  role?: 'admin' | 'user'; // For testing purposes
}

export interface RegisterData extends Record<string, unknown> {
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

export interface LoginApiResponse {
  access_token: string;
  token_type: string;
  user_id: string;
  email: string;
  first_name: string;
  last_name: string;
  role_code: string;
}

export interface VerifyTokenApiResponse {
  valid: boolean;
  user_id: string;
  email: string;
  role_code: string;
}

