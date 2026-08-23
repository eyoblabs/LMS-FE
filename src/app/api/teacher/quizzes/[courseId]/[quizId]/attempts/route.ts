import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendAttempt {
  id: string;
  quiz?: string;
  student?: string;
  student_name?: string;
  studentName?: string;
  quiz_title?: string;
  quizTitle?: string;
  score?: number | null;
  passed?: boolean | null;
  status?: string;
  created_at?: string;
  createdAt?: string;
}

const mapAttempt = (a: BackendAttempt) => ({
  id: a.id,
  studentName: a.studentName || a.student_name || 'Student',
  quizTitle: a.quizTitle ?? a.quiz_title,
  score: a.score ?? null,
  passed: a.passed ?? null,
  status: a.status || 'completed',
  submittedAt: a.createdAt ?? a.created_at,
});

export const GET = async (req: NextRequest, ctx: { params: Promise<{ courseId: string; quizId: string }> }) => {
  try {
    const { courseId, quizId } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get(`/courses/${courseId}/quizzes/${quizId}/attempts/`, {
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
      // A 404 means the backend has no attempts resource for this quiz —
      // treat as empty rather than an error. Anything else is surfaced so
      // the client can tell "no attempts" apart from "request failed".
      console.error(
        `Quiz attempts backend error (${res.status}) for /courses/${courseId}/quizzes/${quizId}/attempts/:`,
        JSON.stringify(res.data)
      );
      if (res.status === 404) {
        return NextResponse.json({ count: 0, results: [] });
      }
      return NextResponse.json(
        { count: 0, results: [], error: res.data?.detail || res.data?.message || 'Failed to fetch attempts' },
        { status: res.status }
      );
    }

    const data = res.data;
    const results = Array.isArray(data) ? data : (data?.data || data?.results || []);
    return NextResponse.json({
      count: Array.isArray(data) ? data.length : (data?.count ?? results.length),
      results: results.map(mapAttempt),
    });
  } catch (error: unknown) {
    console.error('Teacher Quiz Attempts API error:', error);
    return NextResponse.json(
      { count: 0, results: [], error: 'Failed to fetch attempts' },
      { status: 500 }
    );
  }
};
