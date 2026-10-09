import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/assessments/quizzes/', {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json([]);
    }

    const rawItems = res.data?.data || res.data?.results || res.data || [];
    const items = Array.isArray(rawItems) ? rawItems : [];

    interface RawQuizItem {
      id: string | number;
      lessonTitle?: string;
      lesson_title?: string;
      title?: string;
      description?: string;
      questions?: unknown[];
      questionCount?: number;
      question_count?: number;
      timeLimitMinutes?: number;
      time_limit_minutes?: number;
      passingScore?: number;
      passing_score?: number;
      attemptsCount?: number;
      attempts_count?: number;
    }

    const cards = (items as RawQuizItem[]).map((q) => {
      const questionsCount = Array.isArray(q.questions)
        ? q.questions.length
        : Number(q.questionCount ?? q.question_count ?? 0);

      return {
        id: String(q.id),
        moduleLabel: q.lessonTitle || q.lesson_title || 'MODULE ASSESSMENT',
        title: q.title || 'Course Quiz',
        subtitle:
          q.description ||
          'Confirm your understanding before moving to the next lesson.',
        questionCount: questionsCount,
        timeLimitMinutes: Number(q.timeLimitMinutes ?? q.time_limit_minutes ?? 20),
        passingScorePercent: Number(q.passingScore ?? q.passing_score ?? 60),
        attemptsUsed: Number(q.attemptsCount ?? q.attempts_count ?? 0),
        autoSaveNote: 'Auto-saved per question',
      };
    });

    return NextResponse.json(cards);
  } catch (error: unknown) {
    console.error('Student Assessments proxy error:', error);
    return NextResponse.json([]);
  }
}
