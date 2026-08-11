import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async (req: NextRequest) => {

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Use the same /auth/profile/ endpoint as PATCH for consistency
    const res = await serverAxiosInstance.get(`/auth/profile/`, {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      validateStatus: () => true,
    });


    if (res.status === 401) {
      // Token might be expired, clear cookies
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to fetch profile' },
        { status: res.status }
      );
    }

    const responseData = { success: true, user: res.data };

    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error('Profile API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export const PATCH = async (req: NextRequest) => {

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    const res = await serverAxiosInstance.patch(`/auth/profile/`, body, {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      validateStatus: () => true,
    });



    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to update profile' },
        { status: res.status }
      );
    }

    const responseData = { success: true, user: res.data };

    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error('Profile Update API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
