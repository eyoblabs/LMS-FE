import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies, } from 'next/headers';
import { TeacherNotification } from '@/types/teacher';

interface BackendNotification {
  id: string;
  type: string;
  title: string;
  body: string;
  createdAt?: string | null;
  channel?: string | null;
  isRead?: boolean | null;
  readAt?: string | null;
}

const TYPE_MAP: Record<string, TeacherNotification['type']> = {
  ASSIGNMENT_DUE: 'submission',
  ASSIGNMENT_GRADED: 'submission',
  ASSIGNMENT_FEEDBACK: 'submission',
  GRADE_POSTED: 'submission',
  ENROLLMENT_CONFIRMED: 'enrollment',
  COURSE_UPDATE: 'warning',
  SYSTEM_ALERT: 'warning',
  ADMISSION_APPROVED: 'warning',
  ADMISSION_UPDATE: 'warning',
  DAILY_GOAL_REMINDER: 'warning',
  NEW_COUNSELING_MESSAGE: 'enrollment',
  FORUM_REPLY: 'submission',
  PAYMENT_RECEIVED: 'success',
  CERTIFICATE_AWARDED: 'success',
  CERTIFICATE_EARNED: 'success',
};

const CATEGORY_MAP: Record<string, TeacherNotification['category']> = {
  IN_APP: 'Announcements',
  EMAIL: 'Email',
  PUSH: 'Push',
  BOTH: 'Push',
  SMS: 'Messages',
};

const timeAgo = (iso: string): string => {
  if (!iso) return 'Recently';
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return 'Recently';
  const seconds = Math.floor((Date.now() - then) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
  return new Date(iso).toLocaleDateString();
};

const mapNotification = (item: BackendNotification): TeacherNotification => ({
  id: item.id,
  type: TYPE_MAP[item.type] || 'success',
  title: item.title,
  description: item.body,
  time: timeAgo(item.createdAt ?? ''),
  category: CATEGORY_MAP[item.channel ?? ''] || 'Announcements',
  isRead: !!item.isRead,
  readAt: item.readAt ?? null,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/notifications/', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      // Fallback empty list if notification endpoint is empty
      return NextResponse.json([]);
    }

    const items = res.data?.data || res.data?.results || [];
    return NextResponse.json(items.map(mapNotification));
  } catch (error: unknown) {
    console.error('Teacher Notifications API error:', error);
    return NextResponse.json([]);
  }
};
