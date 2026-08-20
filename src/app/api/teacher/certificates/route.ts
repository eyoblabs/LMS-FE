import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendCertificate {
  id: string;
  student?: string;
  student_name?: string;
  course?: string;
  course_title?: string;
  certificate_number?: string;
  status?: string;
  issued_at?: string;
  qr_code_url?: string;
  pdf_url?: string;
  is_revoked?: boolean;
  revoked_reason?: string;
}

const mapCertificate = (c: BackendCertificate) => ({
  id: c.id,
  student: c.student,
  studentName: c.student_name || 'Student',
  course: c.course,
  courseTitle: c.course_title || 'Course',
  certificateNumber: c.certificate_number,
  status: c.status || 'active',
  issuedAt: c.issued_at,
  qrCodeUrl: c.qr_code_url,
  pdfUrl: c.pdf_url,
  isRevoked: !!c.is_revoked,
  revokedReason: c.revoked_reason,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/certificates/certificates/', {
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
    return NextResponse.json(Array.isArray(items) ? items.map(mapCertificate) : []);
  } catch (error: unknown) {
    console.error('Teacher Certificates API error:', error);
    return NextResponse.json([]);
  }
};
