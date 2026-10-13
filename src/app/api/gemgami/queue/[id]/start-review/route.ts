import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const dynamic = 'force-dynamic';

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Try canonical hyphenated endpoint, fallback to underscore
    let res = await serverAxiosInstance.post(
      `/moderation/queue/${id}/start-review/`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    if (res.status === 404) {
      res = await serverAxiosInstance.post(
        `/moderation/queue/${id}/start_review/`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
          validateStatus: () => true,
        }
      );
    }

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json(res.data ?? { success: true });
    }

    return NextResponse.json(
      { error: res.data?.detail || 'Failed to claim review item' },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error('Start review error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
