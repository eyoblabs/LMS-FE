import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';
import { mapPost } from '../route';

interface BackendPostsEnvelope {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results?: Parameters<typeof mapPost>[0][];
}

const getAuthHeaders = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(ENV.jwtCookieName)?.value;
  if (!token) return null;
  return { 'Authorization': `Bearer ${token}` };
};

export async function GET(req: NextRequest, ctx: { params: Promise<{ courseId: string; threadId: string }> }) {
  try {
    const { courseId, threadId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const res = await serverAxiosInstance.get(`/courses/${courseId}/forums/threads/${threadId}/posts/`, {
      headers,
      params: Object.fromEntries(searchParams.entries()),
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
        { error: res.data?.detail || res.data?.message || 'Failed to fetch posts' },
        { status: res.status }
      );
    }

    const data = res.data as BackendPostsEnvelope | Parameters<typeof mapPost>[0][];
    const results = Array.isArray(data) ? data : (data.results || []);
    return NextResponse.json({
      count: Array.isArray(data) ? data.length : (data.count ?? results.length),
      results: results.map(mapPost),
    });
  } catch (error: unknown) {
    console.error('Teacher Forum Posts API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest, ctx: { params: Promise<{ courseId: string; threadId: string }> }) {
  try {
    const { courseId, threadId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post(`/courses/${courseId}/forums/threads/${threadId}/posts/`, body, {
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
        { error: firstFieldError(res.data) || res.data?.detail || res.data?.message || 'Failed to post reply' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapPost(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Forum Post API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
