import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const POST = async (req: NextRequest, ctx: { params: Promise<{ courseId: string }> }) => {
  try {
    const { courseId } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.post(`/courses/${courseId}/submit-review/`, {}, {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.error || res.data?.detail || 'Failed to submit course for review' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data);
  } catch (error: unknown) {
    console.error('Teacher Submit Course for Review API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
