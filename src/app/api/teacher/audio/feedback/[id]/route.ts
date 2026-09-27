import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';
import { audioFeedbackFieldsSchema, validateAudioUpload } from '@/lib/audio-validation';

/**
 * The backend exposes AudioFeedback as a ModelViewSet, so re-grading is a
 * PATCH against an existing feedback row. POSTing again would violate the
 * OneToOne on `submission` and surface as a 500.
 */
export const PATCH = async (req: NextRequest, ctx: { params: Promise<{ id: string }> }) => {
  try {
    const { id } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const raw = await req.formData();

    // Only forward the fields that are actually present, so a partial update
    // never blanks a column the caller did not send.
    const forward = new FormData();
    const hasGrade = raw.has('grade');
    const hasNotes = raw.has('notes');

    if (hasGrade) {
      const parsedGrade = audioFeedbackFieldsSchema.shape.grade.safeParse(raw.get('grade'));
      if (!parsedGrade.success) {
        return NextResponse.json(
          { error: 'Grade must be between 0 and 100.', code: 'gradeOutOfRange', field: 'grade' },
          { status: 400 }
        );
      }
      forward.append('grade', String(parsedGrade.data));
    }

    if (hasNotes) {
      const parsedNotes = audioFeedbackFieldsSchema.shape.notes.safeParse(raw.get('notes'));
      if (!parsedNotes.success) {
        return NextResponse.json(
          { error: 'Notes must be at most 5000 characters.', code: 'notesTooLong', field: 'notes' },
          { status: 400 }
        );
      }
      forward.append('notes', parsedNotes.data as string);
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
      forward.append('feedback_audio_file', audio, audio.name);
    }

    if (!hasGrade && !hasNotes && !forward.has('feedback_audio_file')) {
      return NextResponse.json(
        { error: 'No updatable fields provided', code: 'emptyPayload' },
        { status: 400 }
      );
    }

    const res = await serverAxiosInstance.patch(`/audio/feedback/${id}/`, forward, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 403/404 come from the backend's course-ownership scoping.
    if (res.status < 200 || res.status >= 300) {
      const message =
        (typeof res.data?.error?.message === 'string' && res.data.error.message) ||
        res.data?.detail ||
        firstFieldError(res.data?.error?.details ?? res.data) ||
        'Failed to update feedback';
      return NextResponse.json({ error: message, code: 'upstreamError' }, { status: res.status });
    }

    return NextResponse.json(res.data);
  } catch (error: unknown) {
    console.error('Teacher Update Audio Feedback API error:', error);
    return NextResponse.json({ error: 'Internal Server Error', code: 'serverError' }, { status: 500 });
  }
};
