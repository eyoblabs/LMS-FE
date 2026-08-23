import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async (req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get(`/cohorts/cohorts/${id}/enrollments/`, {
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
    return NextResponse.json(
      (Array.isArray(items) ? items : []).map((e: { id: string; cohort?: string; cohort_name?: string; cohortName?: string; student?: string; student_email?: string; studentEmail?: string; enrolled_at?: string; enrolledAt?: string; is_active?: boolean; isActive?: boolean }) => ({
        id: e.id,
        cohort: e.cohort || id,
        cohortName: e.cohortName ?? e.cohort_name,
        student: e.student || '',
        studentEmail: e.studentEmail ?? e.student_email,
        enrolledAt: e.enrolledAt ?? e.enrolled_at,
        isActive: !!(e.isActive ?? e.is_active),
      }))
    );
  } catch (error: unknown) {
    console.error('Teacher Cohort Enrollments API error:', error);
    return NextResponse.json([]);
  }
};
