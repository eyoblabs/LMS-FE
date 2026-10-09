import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const headers = { 'Authorization': `Bearer ${token}` };
    const url = new URL(req.url);
    let courseId = url.searchParams.get('courseId');

    const body = await req.formData();
    
    // If courseId not in query, try to get from form data
    if (!courseId) {
      const formCourseId = body.get('courseId');
      if (formCourseId && typeof formCourseId === 'string') {
        courseId = formCourseId;
      }
    }

    if (!courseId) {
      return NextResponse.json(
        { error: 'courseId is required' },
        { status: 400 }
      );
    }

    const payload = new FormData();

    // Map form fields to Django expectations
    for (const [key, value] of body.entries()) {
      if (key === 'file') {
        // Django expects 'file_key' for the file field
        payload.append('file_key', value);
      } else if (key === 'courseId') {
        // Skip courseId since we pass it in the URL path
        continue;
      } else {
        // Pass through other fields (textBody, etc.)
        payload.append(key, value);
      }
    }

    // Submit to Django backend
    const res = await serverAxiosInstance.post(
      `/courses/${courseId}/assignments/${id}/submit/`,
      payload,
      { headers, validateStatus: () => true }
    );

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || 'Failed to submit assignment' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data);
  } catch (error: unknown) {
    console.error('Student Assignment Submit error:', error);
    return NextResponse.json(
      { error: 'Failed to submit assignment' },
      { status: 500 }
    );
  }
}
