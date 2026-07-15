import { NextResponse } from 'next/server';
import { ENV } from '@/lib/env';

export const setAuthCookies = (
  response: NextResponse,
  access: string,
  refresh: string,
) => {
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
};
