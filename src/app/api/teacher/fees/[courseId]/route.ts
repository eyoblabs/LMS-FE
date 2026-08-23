import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';

interface BackendFeeSchedule {
  id: string;
  course?: string;
  amount?: number;
  currency?: string;
  display_amount?: string;
  displayAmount?: string;
  due_date?: string;
  dueDate?: string;
  is_active?: boolean;
  isActive?: boolean;
  created_at?: string;
  createdAt?: string;
}

const mapFee = (f: BackendFeeSchedule) => ({
  id: f.id,
  course: f.course,
  amount: f.amount ?? 0,
  currency: f.currency || 'ETB',
  displayAmount: f.displayAmount || f.display_amount || `${(Number(f.amount || 0) / 100).toFixed(2)} ${f.currency || 'ETB'}`,
  dueDate: f.dueDate ?? f.due_date,
  isActive: !!(f.isActive ?? f.is_active),
  createdAt: f.createdAt ?? f.created_at,
});

export const GET = async (req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) => {
  try {
    const { courseId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get(`/courses/${courseId}/fees/`, {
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
    return NextResponse.json(Array.isArray(items) ? items.map(mapFee) : []);
  } catch (error: unknown) {
    console.error('Teacher Course Fees API error:', error);
    return NextResponse.json([]);
  }
};

export const POST = async (req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) => {
  try {
    const { courseId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post(`/courses/${courseId}/fees/`, body, {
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
        { error: firstError || res.data?.error || res.data?.detail || 'Failed to create fee schedule' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapFee(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Fee API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
