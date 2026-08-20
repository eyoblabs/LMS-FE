import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendAudioFeedback {
  id: string;
  submission?: string;
  teacher?: string;
  teacher_name?: string;
  feedback_audio_file?: string;
  grade?: number;
  notes?: string;
  created_at?: string;
}

const mapFeedback = (f: BackendAudioFeedback) => ({
  id: f.id,
  submission: f.submission,
  teacher: f.teacher,
  teacherName: f.teacher_name,
  feedbackAudioFile: f.feedback_audio_file,
  grade: f.grade,
  notes: f.notes || '',
  createdAt: f.created_at,
});

interface BackendAudioSubmission {
  id: string;
  student?: string;
  assignment?: string;
  assignment_title?: string;
  audio_file?: string;
  status?: string;
  offline_created_at?: string;
  synced_at?: string;
  attempts?: number;
  feedback?: BackendAudioFeedback | null;
  created_at?: string;
}

const mapSubmission = (s: BackendAudioSubmission) => ({
  id: s.id,
  student: s.student || '',
  assignment: s.assignment,
  assignmentTitle: s.assignment_title || 'Assignment',
  audioFile: s.audio_file,
  status: s.status || 'pending',
  offlineCreatedAt: s.offline_created_at,
  syncedAt: s.synced_at,
  attempts: s.attempts || 0,
  feedback: s.feedback ? mapFeedback(s.feedback) : undefined,
  createdAt: s.created_at,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/audio/submissions/', {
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
    return NextResponse.json(Array.isArray(items) ? items.map(mapSubmission) : []);
  } catch (error: unknown) {
    console.error('Teacher Audio Submissions API error:', error);
    return NextResponse.json([]);
  }
};
