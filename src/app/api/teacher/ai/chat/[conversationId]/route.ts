import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

export const DELETE = async (
  req: NextRequest,
  { params }: { params: Promise<{ conversationId: string }> }
) => {
  try {
    const { conversationId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.delete(`/ai/chat/${conversationId}/delete/`, {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.detail || 'Failed to delete conversation' },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Teacher AI Delete Conversation API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
