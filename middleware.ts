/**
 * Next.js Middleware for Route Protection
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { PUBLIC_ROUTES, ROUTE_ACCESS, DASHBOARD_ROUTES } from './lib/constants';
import { UserRole } from './types/rbac';
import { validateToken } from './lib/auth-server';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes
  if (PUBLIC_ROUTES.includes(pathname) || pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // Get auth token from cookies
  const authToken = request.cookies.get('auth_token')?.value;

  // If no auth token and trying to access protected route, redirect to login
  if (!authToken) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Validate token with backend API
  const tokenValidation = await validateToken(authToken);

  if (!tokenValidation.isValid) {
    // Token is invalid, clear cookies and redirect to login
    const response = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete('auth_token');
    response.cookies.delete('user_role');
    return response;
  }

  // Get user role from validated token
  const userRole = tokenValidation.user?.role as UserRole;

  // Store/update user role in cookie for future requests
  if (userRole) {
    const response = NextResponse.next();
    response.cookies.set('user_role', userRole, {
      httpOnly: false, // Allow client-side access
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    // Continue with role-based access check
    return checkRoleAccess(request, userRole, response);
  }

  // If no role found, redirect to login
  const loginUrl = new URL('/login', request.url);
  return NextResponse.redirect(loginUrl);
}

/**
 * Check role-based access for the route
 */
function checkRoleAccess(request: NextRequest, userRole: UserRole, response: NextResponse): NextResponse {
  const { pathname } = request.nextUrl;

  // Check if user can access this route
  const canAccess = checkRouteAccess(userRole, pathname);

  if (!canAccess) {
    // Redirect to appropriate dashboard based on role
    const dashboardRoute = DASHBOARD_ROUTES[userRole] || '/admin';
    return NextResponse.redirect(new URL(dashboardRoute, request.url));
  }

  return response;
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

