/**
 * Role Guard Component - Protects content based on user role
 * OPTIMIZED: Non-blocking - uses cookie role immediately for instant response
 * 
 * Note: Permission checking will be handled by the backend in the future
 */

'use client';

import { ReactNode } from 'react';
import { useRBAC } from '@/hooks/use-rbac';
import { UserRole } from '@/types/rbac';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface RoleGuardProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
  fallback?: ReactNode;
  redirectTo?: string;
}

export function RoleGuard({
  children,
  allowedRoles,
  fallback,
  redirectTo,
}: RoleGuardProps) {
  const { role, isLoading } = useRBAC();
  const router = useRouter();

  // Check role access (always calculate, even during loading)
  const hasAccess = allowedRoles && role
    ? allowedRoles.includes(role)
    : true;

  // Always call useEffect - hooks must be called in the same order
  useEffect(() => {
    if (!isLoading && role && !hasAccess && redirectTo) {
      router.push(redirectTo);
    }
  }, [hasAccess, redirectTo, router, isLoading, role]);

  // Only show loading if we truly don't have a role AND we're still loading
  // Since useAuth now reads cookie immediately, this should rarely show
  // This gives instant response like Vite
  if (isLoading && !role) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!hasAccess) {
    if (fallback) {
      return <>{fallback}</>;
    }
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
          <p className="text-gray-600">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  // Render immediately if we have role (instant response)
  return <>{children}</>;
}

