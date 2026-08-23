import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';
import { mapPost } from '../../route';

const getAuthHeaders = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(ENV.jwtCookieName)?.value;
  if (!token) return null;
  return { 'Authorization': `Bearer ${token}` };
};

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ courseId: string; threadId: string; postId: string }> }) {
  try {
    const { courseId, threadId, postId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.patch(
      `/courses/${courseId}/forums/threads/${threadId}/posts/${postId}/`,
      body,
      { headers, validateStatus: () => true }
    );

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: firstFieldError(res.data) || res.data?.detail || res.data?.message || 'Failed to update reply' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapPost(res.data));
  } catch (error: unknown) {
    console.error('Teacher Update Forum Post API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, ctx: { params: Promise<{ courseId: string; threadId: string; postId: string }> }) {
  try {
    const { courseId, threadId, postId } = await ctx.params;
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.delete(
      `/courses/${courseId}/forums/threads/${threadId}/posts/${postId}/`,
      { headers, validateStatus: () => true }
    );

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to delete reply' },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Teacher Delete Forum Post API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
