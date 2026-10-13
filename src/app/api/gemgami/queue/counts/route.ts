import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { parseQueueCounts, ReviewQueueCounts } from '@/types/gemgami/queue';

export const dynamic = 'force-dynamic';

const EMPTY_COUNTS: ReviewQueueCounts = {
  all: 0,
  pending: 0,
  under_review: 0,
  course: 0,
  lesson: 0,
  module: 0,
  assignment: 0,
  quiz: 0,
  manuscript: 0,
};

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json(EMPTY_COUNTS);
    }

    const res = await serverAxiosInstance.get('/moderation/queue/counts/', {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      return NextResponse.json(parseQueueCounts(res.data));
    }

    return NextResponse.json(EMPTY_COUNTS);
  } catch (error: unknown) {
    console.error('Gemgami Queue Counts proxy error:', error);
    return NextResponse.json(EMPTY_COUNTS);
  }
}
