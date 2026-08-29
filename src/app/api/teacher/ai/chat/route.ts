import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

export const GET = async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/ai/chat/history/', {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json([]);
    }

    const items = res.data?.data || res.data?.results || res.data || [];
    return NextResponse.json(Array.isArray(items) ? items : []);
  } catch (error: unknown) {
    console.error('Teacher AI Chat History API error:', error);
    return NextResponse.json([]);
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    if (!body?.message || typeof body.message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const res = await serverAxiosInstance.post('/ai/chat/message/', body, {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || 'AI request failed' },
        { status: res.status }
      );
    }

    const data = res.data || {};
    return NextResponse.json({
      conversation: data.conversation || null,
      latestReply: data.latestReply || data.latest_reply || '',
      citations: data.citations || [],
    });
  } catch (error: unknown) {
    console.error('Teacher AI Chat Message API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};


