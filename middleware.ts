/**
 * Next.js Middleware for Route Protection
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { PUBLIC_ROUTES, ROUTE_ACCESS, DASHBOARD_ROUTES } from './lib/constants';
import { UserRole } from './types/rbac';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes
  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  // Get user role from cookie or header
  // TODO: Replace with actual authentication check from backend
  const userRole = request.cookies.get('user_role')?.value as UserRole | undefined;
  const authToken = request.cookies.get('auth_token')?.value;

  // If no auth token and trying to access protected route, redirect to login
  if (!authToken && !PUBLIC_ROUTES.includes(pathname)) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Check role-based access
  if (userRole && authToken) {
    // Check if user can access this route
    const canAccess = checkRouteAccess(userRole, pathname);
    
    if (!canAccess) {
      // Redirect to appropriate dashboard based on role
      const dashboardRoute = DASHBOARD_ROUTES[userRole] || '/admin';
      return NextResponse.redirect(new URL(dashboardRoute, request.url));
    }
  }

  return NextResponse.next();
}

/**
 * Check if a role can access a specific route
 */
function checkRouteAccess(role: UserRole, pathname: string): boolean {
  // Admin can access admin routes
  if (role === 'admin' && pathname.startsWith('/admin')) {
    return true;
  }

  // User can access user routes
  if (role === 'user' && pathname.startsWith('/user')) {
    return true;
  }

  // Admin can also access user routes
  if (role === 'admin' && pathname.startsWith('/user')) {
    return true;
  }

  // Check route-specific access
  for (const [routePattern, allowedRoles] of Object.entries(ROUTE_ACCESS)) {
    if (pathname.startsWith(routePattern)) {
      return allowedRoles.includes(role);
    }
  }

  // Default: deny access for unknown routes
  return false;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};

