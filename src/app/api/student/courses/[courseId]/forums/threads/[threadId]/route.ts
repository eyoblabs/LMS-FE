import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const dynamic = 'force-dynamic';

interface RouteContext {
  params: Promise<{ courseId: string; threadId: string }>;
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const { courseId, threadId } = await context.params;

    if (!courseId || !threadId) {
      return NextResponse.json({ error: 'Course ID and Thread ID are required' }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const res = await serverAxiosInstance.get(`/courses/${courseId}/forums/threads/${threadId}/`, {
      headers: { Authorization: `Bearer ${token}` },
      params: Object.fromEntries(searchParams.entries()),
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || 'Failed to fetch thread' },
        { status: res.status },
      );
    }

    return NextResponse.json(res.data, { status: 200 });
  } catch (error: unknown) {
    console.error('Student Forum Thread Detail proxy error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
