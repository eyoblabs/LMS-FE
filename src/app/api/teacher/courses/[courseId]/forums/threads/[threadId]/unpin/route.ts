import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { mapThread } from '../../route';

const getAuthHeaders = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(ENV.jwtCookieName)?.value;
  if (!token) return null;
  return { 'Authorization': `Bearer ${token}` };
};

export async function POST(req: NextRequest, ctx: { params: Promise<{ courseId: string; threadId: string }> }) {
  try {
    const { courseId, threadId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.post(`/courses/${courseId}/forums/threads/${threadId}/unpin/`, {}, {
      headers,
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
        { error: res.data?.detail || res.data?.message || 'Failed to unpin thread' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapThread(res.data));
  } catch (error: unknown) {
    console.error('Teacher Unpin Forum Thread API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
