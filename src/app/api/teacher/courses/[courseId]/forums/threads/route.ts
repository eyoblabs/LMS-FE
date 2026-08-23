import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';
import { ForumAuthor, ForumThreadSummary } from '@/types/teacher';

interface BackendAuthor {
  id?: string;
  email?: string;
  first_name?: string;
  firstName?: string;
  last_name?: string;
  lastName?: string;
  full_name?: string;
  fullName?: string;
  role?: string;
}

interface BackendThread {
  id?: string;
  course_id?: string;
  courseId?: string;
  title?: string;
  author?: BackendAuthor | null;
  is_pinned?: boolean;
  isPinned?: boolean;
  is_locked?: boolean;
  isLocked?: boolean;
  post_count?: number;
  postCount?: number;
  last_activity_at?: string | null;
  lastActivityAt?: string | null;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
}

export const mapForumAuthor = (a?: BackendAuthor | null): ForumAuthor | null => {
  if (!a?.id) return null;
  return {
    id: a.id,
    email: a.email,
    firstName: a.firstName ?? a.first_name,
    lastName: a.lastName ?? a.last_name,
    fullName: a.fullName ?? a.full_name ?? a.email ?? 'User',
    role: a.role,
  };
};

export const mapThread = (t: BackendThread): ForumThreadSummary => ({
  id: String(t.id ?? ''),
  courseId: t.courseId ?? t.course_id ?? '',
  title: t.title ?? '',
  author: mapForumAuthor(t.author),
  isPinned: !!(t.isPinned ?? t.is_pinned),
  isLocked: !!(t.isLocked ?? t.is_locked),
  postCount: t.postCount ?? t.post_count ?? 0,
  lastActivityAt: t.lastActivityAt ?? t.last_activity_at ?? null,
  createdAt: t.createdAt ?? t.created_at,
  updatedAt: t.updatedAt ?? t.updated_at,
});

const getAuthHeaders = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(ENV.jwtCookieName)?.value;
  if (!token) return null;
  return { 'Authorization': `Bearer ${token}` };
};

export async function GET(req: NextRequest, ctx: { params: Promise<{ courseId: string }> }) {
  try {
    const { courseId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const res = await serverAxiosInstance.get(`/courses/${courseId}/forums/threads/`, {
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
        { error: res.data?.detail || res.data?.message || 'Failed to fetch forum threads' },
        { status: res.status }
      );
    }

    return NextResponse.json({
      count: res.data?.count ?? (Array.isArray(res.data) ? res.data.length : 0),
      results: (res.data?.results || []).map(mapThread),
    });
  } catch (error: unknown) {
    console.error('Teacher Forum Threads API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest, ctx: { params: Promise<{ courseId: string }> }) {
  try {
    const { courseId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post(`/courses/${courseId}/forums/threads/`, body, {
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
        { error: firstFieldError(res.data) || res.data?.detail || res.data?.message || 'Failed to create thread', ...res.data },
        { status: res.status }
      );
    }

    return NextResponse.json(mapThread(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Forum Thread API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
