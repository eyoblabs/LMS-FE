import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendAudioAssignment {
  id: string;
  lesson?: string;
  lesson_title?: string;
  lessonTitle?: string;
  title?: string;
  instructions?: string;
  max_duration_seconds?: number;
  maxDurationSeconds?: number;
  due_date?: string;
  dueDate?: string;
  created_at?: string;
  createdAt?: string;
}

const mapAssignment = (a: BackendAudioAssignment) => ({
  id: a.id,
  lesson: a.lesson,
  lessonTitle: a.lessonTitle ?? a.lesson_title,
  title: a.title || 'Untitled Assignment',
  instructions: a.instructions || '',
  maxDurationSeconds: a.maxDurationSeconds ?? a.max_duration_seconds,
  dueDate: a.dueDate ?? a.due_date,
  createdAt: a.createdAt ?? a.created_at,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/audio/assignments/', {
      headers: { 'Authorization': `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: 'Failed to load audio assignments', code: 'upstreamError' },
        { status: res.status }
      );
    }

    const items = res.data?.data || res.data?.results || res.data || [];
    return NextResponse.json(Array.isArray(items) ? items.map(mapAssignment) : []);
  } catch (error: unknown) {
    console.error('Teacher Audio Assignments API error:', error);
    return NextResponse.json({ error: 'Failed to load audio assignments', code: 'upstreamError' }, { status: 502 });
  }
};

