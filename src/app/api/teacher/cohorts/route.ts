import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

interface BackendCohort {
  id: string;
  name: string;
  nameAmharic?: string;
  course: string;
  courseTitle?: string;
  teacher?: string;
  teacherEmail?: string;
  startsAt?: string;
  endsAt?: string;
  maxStudents?: number;
  studentCount?: number;
  isFull?: boolean;
  isCancelled?: boolean;
  cancelledReason?: string;
  createdAt?: string;
}

const mapCohort = (c: BackendCohort) => ({
  id: c.id,
  name: c.name,
  nameAmharic: c.nameAmharic,
  course: c.course,
  courseTitle: c.courseTitle || 'Course',
  teacher: c.teacher || '',
  teacherEmail: c.teacherEmail,
  startsAt: c.startsAt,
  endsAt: c.endsAt,
  maxStudents: c.maxStudents,
  studentCount: c.studentCount || 0,
  isFull: !!c.isFull,
  isCancelled: !!c.isCancelled,
  cancelledReason: c.cancelledReason,
  createdAt: c.createdAt,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/cohorts/cohorts/', {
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

    const items = res.data?.data || res.data?.results || res.data || [];
    return NextResponse.json({
      count: res.data?.count ?? (Array.isArray(items) ? items.length : 0),
      results: (Array.isArray(items) ? items : []).map(mapCohort),
    });
  } catch (error: unknown) {
    console.error('Teacher Cohorts API error:', error);
    return NextResponse.json({ count: 0, results: [] });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post('/cohorts/cohorts/', body, {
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
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.detail || 'Failed to create cohort' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapCohort(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Cohort API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
