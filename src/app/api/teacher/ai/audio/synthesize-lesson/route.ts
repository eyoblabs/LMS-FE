import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

export const maxDuration = 60; // 1 minute max duration for TTS synthesis

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (!body?.lesson_id) {
      return NextResponse.json({ error: 'lesson_id is required' }, { status: 400 });
    }

    const res = await serverAxiosInstance.post('/ai/blueprints/generate_lesson_audio/', body, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to synthesize audio' },
        { status: res.status }
      );
    }

    const d = res.data;
    return NextResponse.json({
      success: !!d.success,
      lessonId: d.lesson_id ? String(d.lesson_id) : '',
      audioUrl: d.audio_url || '',
      audioPath: d.audio_path || '',
    });
  } catch (error: unknown) {
    console.error('Teacher AI Synthesize Audio API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
