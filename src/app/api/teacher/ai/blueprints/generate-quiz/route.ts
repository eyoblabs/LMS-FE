import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    if (!body?.lesson_id || !body?.topic) {
      return NextResponse.json(
        { error: 'lesson_id and topic are required' },
        { status: 400 }
      );
    }

    const res = await serverAxiosInstance.post('/ai/blueprints/generate_quiz/', body, {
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
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to generate quiz' },
        { status: res.status }
      );
    }

    // Map the backend snake_case payload to the camelCase FE contract.
    const d = res.data;
    return NextResponse.json({
      success: !!d.success,
      quizId: String(d.quiz_id ?? ''),
      courseId: d.course_id ? String(d.course_id) : undefined,
      courseTitle: d.course_title ?? undefined,
      title: d.title ?? '',
      questionCount: d.question_count ?? 0,
      timeLimitMinutes: d.time_limit_minutes,
      passingScore: d.passing_score,
      questions: (d.questions || []).map(
        (q: { text?: string; choices?: { text?: string; is_correct?: boolean }[] }) => ({
          text: q.text ?? '',
          choices: (q.choices || []).map((c) => ({
            text: c.text ?? '',
            isCorrect: !!c.is_correct,
          })),
        })
      ),
    });
  } catch (error: unknown) {
    console.error('Teacher AI Generate Quiz API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

