import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post('/certificates/certificates/generate/', body, {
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
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to generate certificate' },
        { status: res.status }
      );
    }

    const data = res.data;
    const mapped = {
      id: data.id,
      student: data.student,
      studentName: data.studentName || 'Student',
      course: data.course,
      courseTitle: data.courseTitle || 'Course',
      certificateNumber: data.certificateNumber,
      status: data.status || 'active',
      issuedAt: data.issuedAt || new Date().toISOString(),
      qrCodeUrl: data.qrCodeUrl ?? null,
      pdfUrl: data.pdfUrl ?? null,
      isRevoked: !!data.isRevoked,
      revokedReason: data.revokedReason,
    };

    return NextResponse.json(mapped, { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Generate Certificate API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
