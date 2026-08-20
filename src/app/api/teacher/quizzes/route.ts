import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const headers = { 'Authorization': `Bearer ${token}` };

    const [quizzesRes, coursesRes] = await Promise.all([
      serverAxiosInstance.get('/assessments/teacher-quizzes/', { headers, validateStatus: () => true }),
      serverAxiosInstance.get('/courses/?is_teacher=true', { headers, validateStatus: () => true }),
    ]);

    if (quizzesRes.status === 401 || coursesRes.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (quizzesRes.status < 200 || quizzesRes.status >= 300) {
      return NextResponse.json([]);
    }

    const courseIdByTitle = new Map<string, string>();
    for (const course of coursesRes.data?.results || []) {
      if (course?.id && course?.title) {
        courseIdByTitle.set(course.title, course.id);
      }
    }

    const items = quizzesRes.data?.data || quizzesRes.data || [];
    return NextResponse.json(items.map((q: { courseTitle?: string }) => ({
      ...q,
      courseId: courseIdByTitle.get(q.courseTitle || '') || '',
    })));
  } catch (error: unknown) {
    console.error('Teacher Quizzes API error:', error);
    return NextResponse.json([]);
  }
};
