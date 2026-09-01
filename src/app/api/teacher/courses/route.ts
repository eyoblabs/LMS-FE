import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
import { firstFieldError } from '@/lib/proxy-errors';
import { Course } from '@/types/teacher';

interface BackendCourse {
  id: string;
  title: string;
  courseType?: string | null;
  titleAmharic?: string | null;
  isFree?: boolean;
  price?: string | number;
  students?: number;
  averageRating?: number | null;
  isPublished?: boolean;
  isArchived?: boolean;
  reviewStatus?: string | null;
  thumbnail?: string | null;
  createdAt: string;
  updatedAt: string;
}

const mapStatus = (item: BackendCourse): Course["status"] => {
  if (item.isArchived) return 'Archived';
  if (item.isPublished) return 'Published';
  if (item.reviewStatus === 'in_review' || item.reviewStatus === 'approved') {
    return 'Under Review';
  }
  return 'Draft';
};

const mapCourse = (item: BackendCourse): Course => ({
  id: item.id,
  title: item.title,
  category:
    item.courseType === 'short_term' ? 'Short course' : 'Long-term program',
  level: 'Beginner',
  language: item.titleAmharic ? 'Amharic' : 'English',
  price: item.isFree ? 'Free' : `${item.price ?? 0}`,
  students: item.students || 0,
  rating: item.averageRating || 0,
  status: mapStatus(item),
  thumbnail: item.thumbnail || undefined,
  createdAt: item.createdAt,
  updatedAt: item.updatedAt,
});

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get('/courses/?is_teacher=true', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.message || 'Failed to fetch courses' },
        { status: res.status }
      );
    }

    const data = res.data;
    return NextResponse.json({
      ...data,
      results: (data?.results || []).map(mapCourse),
    });
  } catch (error: unknown) {
    console.error('Teacher Courses API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post('/courses/', body, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const detail = res.data?.error || res.data?.detail || res.data?.message;
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: detail || firstError || 'Failed to create course' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapCourse(res.data), { status: 201 });
  } catch (error: unknown) {
    console.error('Teacher Create Course API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

