import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

interface BackendAudioFeedback {
  id: string;
  submission?: string;
  teacher?: string;
  teacher_name?: string;
  teacherName?: string;
  feedback_audio_file?: string;
  feedbackAudioFile?: string;
  grade?: number;
  notes?: string;
  created_at?: string;
  createdAt?: string;
}

const mapFeedback = (f: BackendAudioFeedback) => ({
  id: f.id,
  submission: f.submission,
  teacher: f.teacher,
  teacherName: f.teacherName ?? f.teacher_name,
  feedbackAudioFile: f.feedbackAudioFile ?? f.feedback_audio_file,
  grade: f.grade,
  notes: f.notes || '',
  createdAt: f.createdAt ?? f.created_at,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/audio/feedback/', {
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
    return NextResponse.json(Array.isArray(items) ? items.map(mapFeedback) : []);
  } catch (error: unknown) {
    console.error('Teacher Audio Feedback API error:', error);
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

    const formData = await req.formData();

    if (!formData.get('submission')) {
      return NextResponse.json({ error: 'Submission is required' }, { status: 400 });
    }

    const res = await serverAxiosInstance.post('/audio/feedback/', formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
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
        { error: firstError || res.data?.detail || 'Failed to submit feedback' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapFeedback(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Audio Feedback API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
