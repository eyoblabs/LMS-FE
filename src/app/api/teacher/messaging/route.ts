import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const res = await serverAxiosInstance.get('/messaging/', {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const r = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      r.cookies.delete(ENV.jwtCookieName);
      r.cookies.delete(ENV.refreshTokenCookieName);
      return r;
    }

    return NextResponse.json(res.data ?? []);
  } catch (error) {
    console.error('Messaging conversations API error:', error);
    return NextResponse.json([]);
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const res = await serverAxiosInstance.post('/messaging/', body, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const r = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      r.cookies.delete(ENV.jwtCookieName);
      r.cookies.delete(ENV.refreshTokenCookieName);
      return r;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.error || res.data?.detail || 'Failed to create conversation' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    console.error('Messaging create conversation API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
