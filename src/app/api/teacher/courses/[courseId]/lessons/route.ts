import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

interface BackendLesson {
  id: string;
  title: string;
  order: number;
  video_url?: string;
  videoUrl?: string;
  hls_master_url?: string;
  hlsMasterUrl?: string;
  transcoding_status?: string;
  transcodingStatus?: string;
  audio_url?: string;
  audioUrl?: string;
  pdf_url?: string;
  pdfUrl?: string;
  duration_seconds?: number;
  durationSeconds?: number;
  is_preview?: boolean;
  isPreview?: boolean;
}

const mapLesson = (l: BackendLesson) => ({
  id: l.id,
  title: l.title,
  order: l.order,
  videoUrl: l.videoUrl ?? l.video_url,
  hlsMasterUrl: l.hlsMasterUrl ?? l.hls_master_url,
  transcodingStatus: l.transcodingStatus ?? l.transcoding_status,
  audioUrl: l.audioUrl ?? l.audio_url,
  pdfUrl: l.pdfUrl ?? l.pdf_url,
  durationSeconds: l.durationSeconds ?? l.duration_seconds,
  isPreview: l.isPreview ?? l.is_preview,
});

export const POST = async (req: NextRequest, ctx: { params: Promise<{ courseId: string }> }) => {
  try {
    const { courseId } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post(`/courses/${courseId}/lessons/`, body, {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to create lesson' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapLesson(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Lesson API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
