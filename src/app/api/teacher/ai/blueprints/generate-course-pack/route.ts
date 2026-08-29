import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

export const maxDuration = 120; // 2 minutes max duration for full pack generation

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (!body?.lesson_id || !body?.topic) {
      return NextResponse.json({ error: 'lesson_id and topic are required' }, { status: 400 });
    }

    const res = await serverAxiosInstance.post('/ai/blueprints/generate_course_pack/', body, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to generate course pack' },
        { status: res.status }
      );
    }

    const d = res.data;
    const l = d.lesson || {};

    return NextResponse.json({
      success: !!d.success,
      lesson: {
        lessonId: l.lesson_id || String(body.lesson_id),
        courseId: l.course_id,
        courseTitle: l.course_title,
        title: l.title || body.topic,
        status: l.status || 'draft',
        objective: l.objective || '',
        contentEnglish: l.content_english || '',
        contentAmharic: l.content_amharic || '',
        contentGeez: l.content_geez || '',
        scriptureRefs: (l.scripture_refs || []).map((s: { reference?: string; text?: string }) => ({
          reference: s.reference || '',
          text: s.text || '',
        })),
        discussionQuestions: l.discussion_questions || [],
      },
      quiz: d.quiz ? {
        quizId: d.quiz.quiz_id,
        title: d.quiz.title,
        questionCount: d.quiz.question_count,
        questions: (d.quiz.questions || []).map((q: { text: string; choices: string[]; correct_index: number }) => ({
          text: q.text,
          choices: q.choices,
          correctIndex: q.correct_index,
        })),
      } : null,
      assignments: (d.assignments || []).map((a: { id: string; title: string; description: string; max_score: number }) => ({
        id: a.id,
        title: a.title,
        description: a.description,
        maxScore: a.max_score,
      })),
    });
  } catch (error: unknown) {
    console.error('Teacher AI Generate Course Pack API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
