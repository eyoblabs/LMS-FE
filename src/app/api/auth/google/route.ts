import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const formattedBody = {
      ...body,
      id_token: body.idToken || body.id_token,
    };

    const res = await serverAxiosInstance.post(`/auth/google/`, formattedBody, {
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Google Auth failed', ...res.data },
        { status: res.status }
      );
    }

    const data = res.data;
    const { access, refresh } = data;

    const response = NextResponse.json({ success: true, ...data });

    if (access && refresh) {
      response.cookies.set({
        name: ENV.jwtCookieName,
        value: access,
        httpOnly: true,
        secure: ENV.isProduction,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });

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
  } catch (error: any) {
    console.error('Google Auth API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
