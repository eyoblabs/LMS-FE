import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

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

interface BackendAudioSubmission {
  id: string;
  student?: string;
  assignment?: string;
  assignment_title?: string;
  assignmentTitle?: string;
  audio_file?: string;
  audioFile?: string;
  status?: string;
  offline_created_at?: string;
  offlineCreatedAt?: string;
  synced_at?: string;
  syncedAt?: string;
  attempts?: number;
  feedback?: BackendAudioFeedback | null;
  created_at?: string;
  createdAt?: string;
}

const mapSubmission = (s: BackendAudioSubmission) => ({
  id: s.id,
  student: s.student || '',
  assignment: s.assignment,
  assignmentTitle: s.assignmentTitle || s.assignment_title || 'Assignment',
  audioFile: s.audioFile ?? s.audio_file,
  status: s.status || 'pending',
  offlineCreatedAt: s.offlineCreatedAt ?? s.offline_created_at,
  syncedAt: s.syncedAt ?? s.synced_at,
  attempts: s.attempts || 0,
  feedback: s.feedback ? mapFeedback(s.feedback) : undefined,
  createdAt: s.createdAt ?? s.created_at,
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
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: 'Failed to load audio submissions', code: 'upstreamError' },
        { status: res.status }
      );
    }

    const items = res.data?.data || res.data?.results || res.data || [];
    return NextResponse.json(Array.isArray(items) ? items.map(mapSubmission) : []);
  } catch (error: unknown) {
    console.error('Teacher Audio Submissions API error:', error);
    return NextResponse.json({ error: 'Failed to load audio submissions', code: 'upstreamError' }, { status: 502 });
  }
};

