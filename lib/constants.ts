/**
 * Application Constants
 */

import { UserRole } from '@/types/rbac';

/**
 * Route access configuration
 */
export const ROUTE_ACCESS: Record<string, UserRole[]> = {
  '/admin': ['admin'],
  '/user': ['user', 'admin'], // Admin can also access user routes
  '/login': [],
  '/register': [],
  '/forgot-password': [], // Public route for forgot password
  '/set-password': [], // Public route for password setup
  '/reset-password': [], // Public route for password reset
};

/**
 * Dashboard routes for each role
 */
export const DASHBOARD_ROUTES: Record<UserRole, string> = {
  admin: '/admin',
  user: '/user', // Reserved for future use
};

/**
 * Public routes that don't require authentication
 */
export const PUBLIC_ROUTES = ['/login', '/register', '/forgot-password', '/set-password', '/reset-password', '/', '/terms', '/privacy'];

