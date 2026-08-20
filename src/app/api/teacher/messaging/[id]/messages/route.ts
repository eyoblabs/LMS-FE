import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) => {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const searchParams = req.nextUrl.searchParams;
    const limit = searchParams.get('limit') || '50';
    const offset = searchParams.get('offset') || '0';

    const res = await serverAxiosInstance.get(`/messaging/${id}/messages/`, {
      headers: { Authorization: `Bearer ${token}` },
      params: { limit, offset },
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
    console.error('Messaging messages API error:', error);
    return NextResponse.json([]);
  }
};

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) => {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const res = await serverAxiosInstance.post(`/messaging/${id}/send_message/`, body, {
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
        { error: res.data?.error || res.data?.detail || 'Failed to send message' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data, { status: 201 });
  } catch (error) {
    console.error('Messaging send API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
