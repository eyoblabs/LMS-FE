import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = req.nextUrl;
    const requestedRole = searchParams.get('role') || 'student';
    const role = requestedRole === 'gemgami' ? 'committee' : requestedRole;
    const page = searchParams.get('page') || '1';
    const pageSize = searchParams.get('page_size') || '10';
    const q = searchParams.get('q') || '';
    const isActive = searchParams.get('is_active');
    const isApprovedTeacher = searchParams.get('is_approved_teacher');

    const params: Record<string, string> = {
      role,
      page,
      page_size: pageSize,
    };
    if (q) params.q = q;
    if (isActive !== null && isActive !== undefined && isActive !== '') {
      params.is_active = isActive;
    }
    if (isApprovedTeacher !== null && isApprovedTeacher !== undefined && isApprovedTeacher !== '') {
      params.is_approved_teacher = isApprovedTeacher;
    }

    const res = await serverAxiosInstance.get('/auth/users/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params,
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to fetch users' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data);
  } catch (error: unknown) {
    console.error('Admin Users API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
