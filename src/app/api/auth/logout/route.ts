import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    const refreshToken = cookieStore.get(ENV.refreshTokenCookieName)?.value;

    // Call backend to invalidate token if applicable
    if (token || refreshToken) {
      try {
        await serverAxiosInstance.post(`/auth/logout/`, { refresh: refreshToken || '' }, {
          headers: {
            'Authorization': token ? `Bearer ${token}` : undefined
          },
          validateStatus: () => true,
        });
      } catch (err) {
        console.warn('Backend logout notification error:', err);
      }
    }

    const response = NextResponse.json({ success: true });

    // Explicitly delete and expire all auth cookies
    response.cookies.delete(ENV.jwtCookieName);
    response.cookies.delete(ENV.refreshTokenCookieName);

    response.cookies.set({
      name: ENV.jwtCookieName,
      value: '',
      httpOnly: true,
      secure: ENV.isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
      expires: new Date(0),
    });

    response.cookies.set({
      name: ENV.refreshTokenCookieName,
      value: '',
      httpOnly: true,
      secure: ENV.isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
      expires: new Date(0),
    });

    return response;
  } catch (error: unknown) {
    console.error('Logout API error:', error);
    const response = NextResponse.json({ success: true });
    response.cookies.delete(ENV.jwtCookieName);
    response.cookies.delete(ENV.refreshTokenCookieName);
    return response;
  }
};
