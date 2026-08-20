import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const PATCH = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) => {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const res = await serverAxiosInstance.patch(`/messaging/${id}/read/`, {}, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const r = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      r.cookies.delete(ENV.jwtCookieName);
      r.cookies.delete(ENV.refreshTokenCookieName);
      return r;
    }

    return NextResponse.json(res.data ?? { status: 'ok' });
  } catch (error) {
    console.error('Messaging read API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
