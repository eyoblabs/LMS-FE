import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { TeacherSubmission } from '@/lib/api/teacherApi';

interface BackendSubmission {
  id: string;
  student: string;
  student_name?: string;
  text_body?: string | null;
  file_key?: string | null;
  file_name?: string | null;
  status?: string;
  score?: number | null;
  feedback?: string | null;
  submitted_at?: string | null;
  is_late?: boolean;
}

const mapSubmission = (s: BackendSubmission): TeacherSubmission => ({
  id: s.id,
  student: s.student,
  studentName: s.student_name || 'Student',
  textBody: s.text_body || undefined,
  fileKey: s.file_key || undefined,
  fileName: s.file_name || undefined,
  status: s.status || 'submitted',
  score: s.score ?? undefined,
  feedback: s.feedback || undefined,
  submittedAt: s.submitted_at || undefined,
  isLate: s.is_late,
});

export const GET = async (req: NextRequest, ctx: { params: Promise<{ courseId: string; assignmentId: string }> }) => {
  try {
    const { courseId, assignmentId } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get(`/courses/${courseId}/assignments/${assignmentId}/submissions/`, {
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

    const items = res.data?.data || [];
    return NextResponse.json(items.map(mapSubmission));
  } catch (error: unknown) {
    console.error('Teacher Submissions API error:', error);
    return NextResponse.json([]);
  }
};
