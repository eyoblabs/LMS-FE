import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendAttempt {
  id: string;
  quiz?: string;
  student?: string;
  student_name?: string;
  quiz_title?: string;
  score?: number | null;
  passed?: boolean | null;
  status?: string;
  created_at?: string;
}

const mapAttempt = (a: BackendAttempt) => ({
  id: a.id,
  studentName: a.student_name || 'Student',
  quizTitle: a.quiz_title,
  score: a.score ?? null,
  passed: a.passed ?? null,
  status: a.status || 'completed',
  submittedAt: a.created_at,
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
      return NextResponse.json({ count: 0, results: [] });
    }

    const data = res.data;
    const results = Array.isArray(data) ? data : (data?.data || data?.results || []);
    return NextResponse.json({
      count: Array.isArray(data) ? data.length : (data?.count ?? results.length),
      results: results.map(mapAttempt),
    });
  } catch (error: unknown) {
    console.error('Teacher Quiz Attempts API error:', error);
    return NextResponse.json({ count: 0, results: [] });
  }
};
