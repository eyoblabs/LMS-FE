import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import { setAuthCookies } from '@/lib/auth-cookies';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

/**
 * Attempts to rotate the session via the refresh-token cookie.
 * Returns the fresh tokens, or null when the session is truly dead.
 */
async function refreshSession(): Promise<{ access?: string; refresh?: string } | null> {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(ENV.refreshTokenCookieName)?.value;
  if (!refreshToken) return null;

  try {
    const res = await serverAxiosInstance.post(
      '/auth/token/refresh/',
      { refresh: refreshToken },
      { validateStatus: () => true }
    );
    if (res.status < 200 || res.status >= 300) return null;
    return { access: res.data?.access, refresh: res.data?.refresh };
  } catch {
    return null;
  }
}

export const GET = async () => {
  try {
    const cookieStore = await cookies();
    let token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Use the same /auth/profile/ endpoint as PATCH for consistency
    let res = await serverAxiosInstance.get(`/auth/profile/`, {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    // Access token expired — rotate silently and retry once before giving up.
    let refreshedTokens: { access?: string; refresh?: string } | null = null;
    if (res.status === 401) {
      refreshedTokens = await refreshSession();
      if (refreshedTokens?.access) {
        token = refreshedTokens.access;
        res = await serverAxiosInstance.get(`/auth/profile/`, {
          headers: { 'Authorization': `Bearer ${token}` },
          validateStatus: () => true,
        });
      }
    }

    if (res.status === 401) {
      // Refresh also failed (or was never possible) — the session is over.
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to fetch profile', ...(typeof res.data === 'object' ? res.data : {}) },
        { status: res.status }
      ); 1
    }

    const responseData = { success: true, user: res.data };
    const response = NextResponse.json(responseData);

    // Hand the rotated tokens back so the browser keeps a fresh session.
    if (refreshedTokens?.access && refreshedTokens.refresh) {
      setAuthCookies(response, refreshedTokens.access, refreshedTokens.refresh);
    }

    return response;
  } catch (error: unknown) {
    console.error('Profile API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export const PATCH = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    let token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    let res = await serverAxiosInstance.patch(`/auth/profile/`, body, {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    let refreshedTokens: { access?: string; refresh?: string } | null = null;
    if (res.status === 401) {
      refreshedTokens = await refreshSession();
      if (refreshedTokens?.access) {
        token = refreshedTokens.access;
        res = await serverAxiosInstance.patch(`/auth/profile/`, body, {
          headers: { 'Authorization': `Bearer ${token}` },
          validateStatus: () => true,
        });
      }
    }

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to update profile', ...(typeof res.data === 'object' ? res.data : {}) },
        { status: res.status }
      );
    }

    const responseData = { success: true, user: res.data };
    const response = NextResponse.json(responseData);

    if (refreshedTokens?.access && refreshedTokens.refresh) {
      setAuthCookies(response, refreshedTokens.access, refreshedTokens.refresh);
    }

    return response;
  } catch (error: unknown) {
    console.error('Profile Update API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
