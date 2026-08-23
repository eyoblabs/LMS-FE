import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';
import { ForumPostItem } from '@/types/teacher';
import { mapForumAuthor, mapThread } from '../route';

interface BackendPost {
  id?: string;
  thread_id?: string;
  threadId?: string;
  author?: Parameters<typeof mapForumAuthor>[0];
  body?: string;
  is_edited?: boolean;
  isEdited?: boolean;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
}

export const mapPost = (p: BackendPost): ForumPostItem => ({
  id: String(p.id ?? ''),
  threadId: p.threadId ?? p.thread_id ?? '',
  author: mapForumAuthor(p.author),
  body: p.body ?? '',
  isEdited: !!(p.isEdited ?? p.is_edited),
  createdAt: p.createdAt ?? p.created_at,
  updatedAt: p.updatedAt ?? p.updated_at,
});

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

    const res = await serverAxiosInstance.get(`/courses/${courseId}/forums/threads/${threadId}/`, {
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
        { error: res.data?.detail || res.data?.message || 'Failed to fetch thread' },
        { status: res.status }
      );
    }

    const postsEnvelope = res.data?.posts || {};
    return NextResponse.json({
      ...mapThread(res.data),
      posts: {
        count: postsEnvelope.count ?? (Array.isArray(postsEnvelope.results) ? postsEnvelope.results.length : 0),
        results: (postsEnvelope.results || []).map(mapPost),
      },
    });
  } catch (error: unknown) {
    console.error('Teacher Forum Thread Detail API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ courseId: string; threadId: string }> }) {
  try {
    const { courseId, threadId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.patch(`/courses/${courseId}/forums/threads/${threadId}/`, body, {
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
        { error: firstFieldError(res.data) || res.data?.detail || res.data?.message || 'Failed to update thread' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapThread(res.data));
  } catch (error: unknown) {
    console.error('Teacher Update Forum Thread API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, ctx: { params: Promise<{ courseId: string; threadId: string }> }) {
  try {
    const { courseId, threadId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.delete(`/courses/${courseId}/forums/threads/${threadId}/`, {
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
        { error: res.data?.detail || res.data?.message || 'Failed to delete thread' },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Teacher Delete Forum Thread API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
