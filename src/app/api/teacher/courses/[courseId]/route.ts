import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';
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
  thumbnail?: string | null;
  createdAt: string;
  updatedAt: string;
}

interface BackendLesson {
  id: string;
  title: string;
  order: number;
  video_url?: string;
  videoUrl?: string;
  hls_master_url?: string;
  hlsMasterUrl?: string;
  transcoding_status?: string;
  transcodingStatus?: string;
  audio_url?: string;
  audioUrl?: string;
  pdf_url?: string;
  pdfUrl?: string;
  duration_seconds?: number;
  durationSeconds?: number;
  is_preview?: boolean;
  isPreview?: boolean;
}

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
  status: item.isPublished ? 'Published' : 'Draft',
  thumbnail: item.thumbnail || undefined,
  createdAt: item.createdAt,
  updatedAt: item.updatedAt,
});

const mapLessons = (lessons: BackendLesson[] = []) =>
  lessons.map((l) => ({
    id: l.id,
    title: l.title,
    order: l.order,
    videoUrl: l.videoUrl ?? l.video_url,
    hlsMasterUrl: l.hlsMasterUrl ?? l.hls_master_url,
    transcodingStatus: l.transcodingStatus ?? l.transcoding_status,
    audioUrl: l.audioUrl ?? l.audio_url,
    pdfUrl: l.pdfUrl ?? l.pdf_url,
    durationSeconds: l.durationSeconds ?? l.duration_seconds,
    isPreview: l.isPreview ?? l.is_preview,
  }));

export const GET = async (req: NextRequest, ctx: { params: Promise<{ courseId: string }> }) => {
  try {
    const { courseId } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.get(`/courses/${courseId}/`, {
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
      return NextResponse.json(
        { error: res.data?.error || res.data?.detail || 'Failed to fetch course' },
        { status: res.status }
      );
    }

    const data = res.data;
    return NextResponse.json({
      ...mapCourse(data),
      titleAmharic: data.titleAmharic ?? null,
      courseType: data.courseType ?? null,
      isFree: !!data.isFree,
      priceAmount: data.price != null ? Number(data.price) : undefined,
      isPublished: !!data.isPublished,
      teacherName: data.teacherName,
      lessons: mapLessons(data.lessons),
    });
  } catch (error: unknown) {
    console.error('Teacher Course Detail API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export const PATCH = async (req: NextRequest, ctx: { params: Promise<{ courseId: string }> }) => {
  try {
    const { courseId } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.patch(`/courses/${courseId}/`, body, {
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
      return NextResponse.json(
        { error: res.data?.error || res.data?.detail || 'Failed to update course' },
        { status: res.status }
      );
    }

    return NextResponse.json(mapCourse(res.data));
  } catch (error: unknown) {
    console.error('Teacher Update Course API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

export const DELETE = async (req: NextRequest, ctx: { params: Promise<{ courseId: string }> }) => {
  try {
    const { courseId } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const res = await serverAxiosInstance.delete(`/courses/${courseId}/`, {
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
      return NextResponse.json(
        { error: res.data?.error || res.data?.detail || 'Failed to delete course' },
        { status: res.status }
      );
    }

    return NextResponse.json({ message: 'Course deleted.' });
  } catch (error: unknown) {
    console.error('Teacher Delete Course API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};
