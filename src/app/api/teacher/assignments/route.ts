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

    const [assignmentsRes, coursesRes] = await Promise.all([
      serverAxiosInstance.get('/courses/teacher_assignments/', { headers, validateStatus: () => true }),
      serverAxiosInstance.get('/courses/?is_teacher=true', { headers, validateStatus: () => true }),
    ]);

    if (assignmentsRes.status === 401 || coursesRes.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (assignmentsRes.status < 200 || assignmentsRes.status >= 300) {
      return NextResponse.json([]);
    }

    const courseIdByTitle = new Map<string, string>();
    for (const course of coursesRes.data?.results || []) {
      if (course?.id && course?.title) {
        courseIdByTitle.set(course.title, course.id);
      }
    }

    const items = assignmentsRes.data?.data || assignmentsRes.data || [];
    return NextResponse.json(items.map((a: { courseTitle?: string }) => ({
      ...a,
      courseId: courseIdByTitle.get(a.courseTitle || '') || '',
    })));
  } catch (error: unknown) {
    console.error('Teacher Assignments API error:', error);
    return NextResponse.json([]);
  }
};
