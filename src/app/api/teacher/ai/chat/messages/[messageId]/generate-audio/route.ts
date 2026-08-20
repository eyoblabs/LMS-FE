import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

const normalizeAudioUrl = (url: string | null | undefined): string | null => {
  if (!url) return null;
  if (/^https?:\/\//.test(url)) return url;
  return `${ENV.backendUrl}${url.startsWith('/') ? url : `/${url}`}`;
};

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ messageId: string }> }
) => {
  try {
    const { messageId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.post(
      `/ai/chat/messages/${messageId}/generate_audio/`,
      {},
      {
        headers: { 'Authorization': `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const detail = res.data?.error || res.data?.detail || 'Failed to generate audio';
      return NextResponse.json({ error: detail }, { status: res.status });
    }

    const rawUrl = res.data?.audioUrl || res.data?.audio_url || null;
    return NextResponse.json({ audioUrl: normalizeAudioUrl(rawUrl) });
  } catch (error: unknown) {
    console.error('Teacher AI Generate Audio API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
