import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const PATCH = async (
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) => {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    // Prevent administrators from suspending their own account
    const isSuspending = body.is_active === false || body.isActive === false;
    if (isSuspending) {
      try {
        const parts = token.split('.');
        if (parts[1]) {
          const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
          const currentUserId = String(payload.user_id ?? payload.id ?? payload.sub ?? '').trim();
          const targetId = String(id).trim();
          if (currentUserId && targetId && currentUserId === targetId) {
            return NextResponse.json(
              { error: 'Administrators cannot suspend their own account.' },
              { status: 400 }
            );
          }
        }
      } catch (jwtErr) {
        console.warn('Could not parse token payload:', jwtErr);
      }
    }

    const res = await serverAxiosInstance.patch(`/auth/users/${id}/`, body, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to update user' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data);
  } catch (error: unknown) {
    console.error('Admin User update API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export const GET = async (
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) => {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get(`/auth/users/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to fetch user' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data);
  } catch (error: unknown) {
    console.error('Admin User get API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
