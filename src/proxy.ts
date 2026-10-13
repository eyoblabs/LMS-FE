import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ENV } from '@/lib/env';
import {
  getHomePathForRole,
  isRoleAllowedForPath,
  type AppRole,
} from '@/lib/auth/roleRouting';

// Add the routes you want to protect here
const protectedRoutes = ['/dashboard', '/profile', '/settings', '/onboarding', '/teacher', '/gemgami', '/admin'];
// Add auth routes that logged-in users shouldn't access
const authRoutes = ['/login', '/signup', '/register', '/forgot-password', '/reset-password', '/verify-email'];

function decodeJwtPayload(token: string): { role?: AppRole } | null {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const json = atob(padded);
    return JSON.parse(json) as { role?: AppRole };
  } catch {
    return null;
  }
}

export const proxy = (request: NextRequest) => {
  const token = request.cookies.get(ENV.jwtCookieName)?.value;
  const { pathname } = request.nextUrl;
  const claims = token ? decodeJwtPayload(token) : null;
  const role = claims?.role;

  // 1. If user is logged in and tries to access login/signup pages, redirect to their home
  if (token && authRoutes.some(route => pathname.startsWith(route))) {
    // If the session was explicitly marked expired or logged out, clear the cookies and let them log in
    if (request.nextUrl.searchParams.has('expired') || request.nextUrl.searchParams.has('logout')) {
      const response = NextResponse.next();
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }
    return NextResponse.redirect(new URL(getHomePathForRole(role), request.url));
  }

  // 2. Canonical redirect for /gemgami -> /dashboard/gemgami (or user's authorized home if not committee)
  if (pathname === '/gemgami' || pathname.startsWith('/gemgami/')) {
    if (token && role && !isRoleAllowedForPath(role, '/dashboard/gemgami')) {
      return NextResponse.redirect(new URL(getHomePathForRole(role), request.url));
    }
    const target = pathname.replace(/^\/gemgami/, '/dashboard/gemgami');
    return NextResponse.redirect(new URL(target || '/dashboard/gemgami', request.url));
  }

  // 3. Server-side role enforcement: bounce users to their own portal if they try
  //    to hit a dashboard path they're not allowed to render. Only enforced when
  //    the token actually carries a role claim (tokens minted before this feature
  //    lack one) — otherwise the client-side guard handles it and we avoid loops.
  if (token && role && !isRoleAllowedForPath(role, pathname)) {
    const home = getHomePathForRole(role);
    if (!pathname.startsWith(home)) {
      return NextResponse.redirect(new URL(home, request.url));
    }
  }

  // 4. If user is NOT logged in and tries to access a protected route, redirect to login
  //    carrying the original URL so we can return them there after login.
  if (!token && protectedRoutes.some(route => pathname.startsWith(route))) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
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
