import { NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const POST = async () => {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get(ENV.refreshTokenCookieName)?.value;

    if (!refreshToken) {
      return NextResponse.json({ error: 'No refresh token' }, { status: 401 });
    }

    const res = await serverAxiosInstance.post(
      `/auth/token/refresh/`,
      { refresh: refreshToken },
      { validateStatus: () => true },
    );

    if (res.status < 200 || res.status >= 300) {
      const response = NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Session expired' },
        { status: 401 },
      );
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    const { access, refresh } = res.data;

    const response = NextResponse.json({ success: true });

    if (access) {
      response.cookies.set({
        name: ENV.jwtCookieName,
        value: access,
        httpOnly: true,
        secure: ENV.isProduction,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
    }

    if (refresh) {
      response.cookies.set({
        name: ENV.refreshTokenCookieName,
        value: refresh,
        httpOnly: true,
        secure: ENV.isProduction,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return response;
  } catch (error: unknown) {
    console.error('Refresh API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
