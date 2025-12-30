/**
 * RBAC Utilities
 * 
 * Note: Permission checking will be handled by the backend in the future
 */

import { UserRole } from '@/types/rbac';
import { ROUTE_ACCESS, DASHBOARD_ROUTES } from './constants';

/**
 * Check if a user role can access a route
 */
export function canAccessRoute(role: UserRole, route: string): boolean {
  // Admin can access admin routes
  if (role === 'admin' && route.startsWith('/admin')) {
    return true;
  }

  // User can access user routes
  if (role === 'user' && route.startsWith('/user')) {
    return true;
  }

  // Admin can also access user routes
  if (role === 'admin' && route.startsWith('/user')) {
    return true;
  }

  // Check route-specific access
  for (const [routePattern, allowedRoles] of Object.entries(ROUTE_ACCESS)) {
    if (route.startsWith(routePattern)) {
      return allowedRoles.includes(role);
    }
  }

  return false;
}

/**
 * Get the dashboard route for a role
 */
export function getDashboardRoute(role: UserRole): string {
  return DASHBOARD_ROUTES[role] || '/admin';
}

