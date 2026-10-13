import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ count: 0 });
    }

    const res = await serverAxiosInstance.get('/notifications/unread-count/', {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      return NextResponse.json({ count: Number(res.data?.count ?? 0) });
    }

    return NextResponse.json({ count: 0 });
  } catch (error: unknown) {
    console.error('Gemgami Unread Count API error:', error);
    return NextResponse.json({ count: 0 });
  }
}
