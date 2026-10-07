import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const dynamic = 'force-dynamic';

async function refreshSession(): Promise<{ access?: string } | null> {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(ENV.refreshTokenCookieName)?.value;
  if (!refreshToken) return null;

  try {
    const res = await serverAxiosInstance.post(
      '/auth/token/refresh/',
      { refresh: refreshToken },
      { validateStatus: () => true }
    );
    if (res.status >= 200 && res.status < 300 && res.data?.access) {
      return { access: res.data.access };
    }
    return null;
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const cookieStore = await cookies();
    let token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let res = await serverAxiosInstance.get('/student/program/active/', {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const refreshed = await refreshSession();
      if (refreshed?.access) {
        token = refreshed.access;
        res = await serverAxiosInstance.get('/student/program/active/', {
          headers: { Authorization: `Bearer ${token}` },
          validateStatus: () => true,
        });
      }
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.error || 'Failed to fetch program detail' },
        { status: res.status },
      );
    }

    return NextResponse.json(res.data, { status: 200 });
  } catch (error: unknown) {
    console.error('Student Program proxy error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
