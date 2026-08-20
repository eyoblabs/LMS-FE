import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendAudioAssignment {
  id: string;
  lesson?: string;
  lesson_title?: string;
  title?: string;
  instructions?: string;
  max_duration_seconds?: number;
  due_date?: string;
  created_at?: string;
}

const mapAssignment = (a: BackendAudioAssignment) => ({
  id: a.id,
  lesson: a.lesson,
  lessonTitle: a.lesson_title,
  title: a.title || 'Untitled Assignment',
  instructions: a.instructions || '',
  maxDurationSeconds: a.max_duration_seconds,
  dueDate: a.due_date,
  createdAt: a.created_at,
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
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json([]);
    }

    const items = res.data?.data || res.data?.results || res.data || [];
    return NextResponse.json(Array.isArray(items) ? items.map(mapAssignment) : []);
  } catch (error: unknown) {
    console.error('Teacher Audio Assignments API error:', error);
    return NextResponse.json([]);
  }
};
