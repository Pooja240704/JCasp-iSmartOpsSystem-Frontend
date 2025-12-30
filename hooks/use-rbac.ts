/**
 * RBAC Hook
 * 
 * Note: Permission checking will be handled by the backend in the future
 */

'use client';

import { UserRole } from '@/types/rbac';
import { canAccessRoute } from '@/lib/rbac';
import { useAuth } from './use-auth';

export function useRBAC() {
  const { user, isLoading } = useAuth();
  // Don't default to 'user' during loading - wait for actual user data
  const role: UserRole | null = user?.role || null;

  const checkRouteAccess = (route: string): boolean => {
    if (!role) return false;
    return canAccessRoute(role, route);
  };

  return {
    role,
    isLoading,
    checkRouteAccess,
    isAdmin: role === 'admin',
    isUser: role === 'user' || role === 'admin', // All authenticated users
  };
}

