import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendInsight {
  id: string;
  student: string;
  studentName?: string;
  course: string;
  courseTitle?: string;
  category?: string;
  severity?: string;
  summary?: string;
  evidence?: string;
  recommendation?: string;
  isResolved?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const mapInsight = (i: BackendInsight) => ({
  id: i.id,
  student: i.student,
  studentName: i.studentName || 'Student',
  course: i.course,
  courseTitle: i.courseTitle,
  category: i.category || 'general',
  severity: i.severity || 'info',
  summary: i.summary || '',
  evidence: i.evidence,
  recommendation: i.recommendation,
  isResolved: !!i.isResolved,
  createdAt: i.createdAt,
  updatedAt: i.updatedAt,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/courses/internal/progress-insights/', {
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
      return NextResponse.json([]);
    }

    const items = res.data?.data || res.data?.results || res.data || [];
    return NextResponse.json(Array.isArray(items) ? items.map(mapInsight) : []);
  } catch (error: unknown) {
    console.error('Teacher Progress Insights API error:', error);
    return NextResponse.json([]);
  }
};
