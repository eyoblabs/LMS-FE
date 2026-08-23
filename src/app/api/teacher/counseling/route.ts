import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendUserRef {
  id: string;
  first_name?: string;
  firstName?: string;
  lastName?: string;
  last_name?: string;
  name?: string;
  email?: string;
}

interface BackendCounselingMessage {
  id: string;
  student?: BackendUserRef;
  spiritual_father?: BackendUserRef;
  spiritualFather?: BackendUserRef;
  content?: string;
  is_read?: boolean;
  isRead?: boolean;
  created_at?: string;
  createdAt?: string;
}

const mapUser = (u?: BackendUserRef) =>
  u
    ? {
        id: u.id,
        name: [u.firstName || u.first_name, u.lastName || u.last_name].filter(Boolean).join(' ') || u.name || u.email || 'User',
        email: u.email,
      }
    : null;

const mapMessage = (m: BackendCounselingMessage) => ({
  id: m.id,
  student: mapUser(m.student),
  spiritualFather: mapUser(m.spiritualFather ?? m.spiritual_father),
  content: m.content || '',
  isRead: !!(m.isRead ?? m.is_read),
  createdAt: m.createdAt ?? m.created_at,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/counseling/inbox/', {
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
    return NextResponse.json(Array.isArray(items) ? items.map(mapMessage) : []);
  } catch (error: unknown) {
    console.error('Teacher Counseling Inbox API error:', error);
    return NextResponse.json([]);
  }
};
