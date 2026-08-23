import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendCertificate {
  id: string;
  student?: string;
  course?: string;
  // camelCase — the backend's CamelCaseJSONRenderer emits camelCase keys
  studentName?: string;
  courseTitle?: string;
  certificateNumber?: string;
  status?: string;
  issuedAt?: string;
  qrCodeUrl?: string | null;
  pdfUrl?: string | null;
  isRevoked?: boolean;
  revokedReason?: string;
}

const mapCertificate = (c: BackendCertificate) => ({
  id: c.id,
  student: c.student,
  studentName: c.studentName || 'Student',
  course: c.course,
  courseTitle: c.courseTitle || 'Course',
  certificateNumber: c.certificateNumber,
  status: c.status || 'active',
  issuedAt: c.issuedAt,
  qrCodeUrl: c.qrCodeUrl ?? null,
  pdfUrl: c.pdfUrl ?? null,
  isRevoked: !!c.isRevoked,
  revokedReason: c.revokedReason,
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
