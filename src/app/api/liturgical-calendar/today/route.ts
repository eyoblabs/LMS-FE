import { NextRequest, NextResponse } from 'next/server';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { cookies } from 'next/headers';

interface BackendContent {
  course?: { id: string; title: string; title_amharic?: string | null };
  lesson?: { id: string; title: string; course_id: string };
  audio_assignment?: { id: string; title: string; lesson_id: string };
  external_url?: string;
}

const mapRecommendation = (r: Record<string, unknown>) => {
  const content = (r.content || {}) as BackendContent;
  return {
    id: String(r.id ?? ''),
    category: String(r.category ?? 'general'),
    title: String(r.title ?? ''),
    titleAmharic: r.title_amharic || undefined,
    description: r.description || undefined,
    descriptionAmharic: r.description_amharic || undefined,
    matchType: String(r.match_type ?? ''),
    priority: Number(r.priority ?? 0),
    content: {
      course: content.course
        ? {
            id: content.course.id,
            title: content.course.title,
            titleAmharic: content.course.title_amharic || undefined,
          }
        : undefined,
      lesson: content.lesson,
      audioAssignment: content.audio_assignment,
      externalUrl: content.external_url,
    },
  };
};

export const GET = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const lang = req.nextUrl.searchParams.get('lang') === 'english' ? 'english' : 'amharic';
    const res = await serverAxiosInstance.get(
      `/liturgical-calendar/today/?lang=${lang}`,
      {
        headers: { 'Authorization': `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    if (res.status === 401) {
      const response = NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.error?.message || res.data?.detail || 'Failed to fetch liturgical brief' },
        { status: res.status }
      );
    }

    const data = res.data || {};
    return NextResponse.json({
      ethiopianDate: data.ethiopianDate,
      gregorianDate: data.gregorianDate,
      formattedDate: data.formattedDate,
      formattedDateGeez: data.formattedDateGeez,
      isFastingDay: !!data.isFastingDay,
      weeklyFast: !!data.weeklyFast,
      feasts: Array.isArray(data.feasts) ? data.feasts : [],
      fastingPeriods: Array.isArray(data.fastingPeriods) ? data.fastingPeriods : [],
      recommendations: Array.isArray(data.recommendations)
        ? data.recommendations.map(mapRecommendation)
        : [],
    });
  } catch (error: unknown) {
    console.error('Liturgical Calendar API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
};

