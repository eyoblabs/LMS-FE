import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

export const GET = async () => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/auth/profile/', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    const isApproved = res.data?.isApprovedTeacher ?? res.data?.is_approved_teacher ?? false;
    if (res.data?.role === 'teacher' && !isApproved) {
      return NextResponse.json(
        { error: 'Teacher accreditation required to access teacher settings.' },
        { status: 403 }
      );
    }

    const defaultSettings = {
      notifications: {
        submissions: true,
        reviews: true,
        reminders: true,
        messages: true,
        digest: false,
      },
      language: "English" as const,
    };

    return NextResponse.json(res.data?.preferences || defaultSettings);
  } catch (error: unknown) {
    console.error('Teacher Settings GET API error:', error);
    return NextResponse.json({
      notifications: {
        submissions: true,
        reviews: true,
        reminders: true,
        messages: true,
        digest: false,
      },
      language: "English",
    });
  }
};

export const PATCH = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    const res = await serverAxiosInstance.patch('/auth/profile/', { preferences: body }, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || 'Failed to update settings' },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data);
  } catch (error: unknown) {
    console.error('Teacher Settings PATCH API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

