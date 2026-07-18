import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ENV } from '@/lib/env';

// Add the routes you want to protect here
const protectedRoutes = ['/dashboard', '/profile', '/settings', '/onboarding'];
// Add auth routes that logged-in users shouldn't access
const authRoutes = ['/login', '/signup', '/register'];

export const middleware = (request: NextRequest) => {
  const token = request.cookies.get(ENV.jwtCookieName)?.value;
  const { pathname } = request.nextUrl;

  // 1. If user is logged in and tries to access login/signup pages, redirect to dashboard
  if (token && authRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 2. If user is NOT logged in and tries to access a protected route, redirect to login
  if (!token && protectedRoutes.some(route => pathname.startsWith(route))) {
    const response = NextResponse.redirect(new URL('/login', request.url));
    // Optionally save the original URL so they can be redirected back after login
    response.cookies.set('callbackUrl', pathname);
    return response;
  }

  // Allow the request to proceed
  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - assets or icons (public files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|assets|icons).*)',
  ],
};
