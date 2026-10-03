import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/student/dashboard/', {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json([]);
    }

    const rawList = res.data?.assignments || [];
    const formatted = Array.isArray(rawList)
      ? rawList.map((a: { id: string; title: string; courseTitle?: string; dueDate?: string; isOverdue?: boolean }, i: number) => ({
          id: a.id,
          orderNumber: i + 1,
          title: a.title,
          statusLabel: a.isOverdue
            ? 'Overdue'
            : a.dueDate
            ? `Due ${new Date(a.dueDate).toLocaleDateString()}`
            : 'Active',
          isCompleted: false,
        }))
      : [];

    return NextResponse.json(formatted);
  } catch (error: unknown) {
    console.error('Student Assignments proxy error:', error);
    return NextResponse.json([]);
  }
}
