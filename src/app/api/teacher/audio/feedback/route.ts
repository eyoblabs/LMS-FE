import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';
import { audioFeedbackFieldsSchema, validateAudioUpload } from '@/lib/audio-validation';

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
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.detail || 'Failed to load audio feedback', code: 'upstreamError' },
        { status: res.status }
      );
    }

    const items = res.data?.data || res.data?.results || res.data || [];
    return NextResponse.json(Array.isArray(items) ? items.map(mapFeedback) : []);
  } catch (error: unknown) {
    console.error('Teacher Audio Feedback API error:', error);
    return NextResponse.json({ error: 'Failed to load audio feedback', code: 'upstreamError' }, { status: 502 });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const raw = await req.formData();

    const submission = raw.get('submission');
    if (typeof submission !== 'string' || !submission.trim()) {
      return NextResponse.json({ error: 'Submission is required', code: 'submissionRequired', field: 'submission' }, { status: 400 });
    }

    const parsed = audioFeedbackFieldsSchema.safeParse({
      submission,
      grade: raw.get('grade') ?? undefined,
      notes: raw.get('notes') ?? undefined,
    });

    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      const field = issue?.path[0];
      return NextResponse.json(
        {
          error: issue?.message ?? 'Invalid feedback payload',
          code: field === 'grade' ? 'gradeOutOfRange' : 'invalidPayload',
          ...(field ? { field: String(field) } : {}),
        },
        { status: 400 }
      );
    }

    const audio = raw.get('feedback_audio_file');
    if (audio && typeof audio !== 'string') {
      const rejection = validateAudioUpload(audio);
      if (rejection) {
        return NextResponse.json(
          { error: 'Unsupported audio file', code: rejection.code, field: rejection.field },
          { status: 400 }
        );
      }
    }

    // Rebuild from known fields only: the incoming FormData is client-supplied
    // and must not be forwarded verbatim.
    const forward = new FormData();
    forward.append('submission', parsed.data.submission);
    if (parsed.data.grade !== undefined) forward.append('grade', String(parsed.data.grade));
    if (parsed.data.notes !== undefined) forward.append('notes', parsed.data.notes);
    if (audio && typeof audio !== 'string') {
      forward.append('feedback_audio_file', audio, audio.name);
    }

    const res = await serverAxiosInstance.post('/audio/feedback/', forward, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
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

