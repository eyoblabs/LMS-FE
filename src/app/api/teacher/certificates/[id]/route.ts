import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const res = await serverAxiosInstance.get(`/certificates/certificates/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json({ error: 'Not found' }, { status: res.status });
    }

    const d = res.data;
    return NextResponse.json({
      id: d.id,
      student: d.student,
      studentName: d.studentName || 'Student',
      course: d.course,
      courseTitle: d.courseTitle || 'Course',
      certificateNumber: d.certificateNumber,
      status: d.status || 'active',
      issuedAt: d.issuedAt,
      qrCodeUrl: d.qrCodeUrl ?? null,
      pdfUrl: d.pdfUrl ?? null,
      isRevoked: !!d.isRevoked,
      revokedReason: d.revokedReason,
    });
  } catch (error: unknown) {
    console.error('Teacher Certificate Detail API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
