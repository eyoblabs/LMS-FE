import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ENV } from '@/lib/env';
import serverAxiosInstance from '@/lib/server-axios';
import { parseGemgamiBadges } from '@/types/gemgami/badges';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({
        reviewQueue: 0,
        liveClasses: 0,
        discussions: 0,
        teacherVerification: 0,
        notifications: 0,
      });
    }

    const res = await serverAxiosInstance.get('/moderation/badges/', {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json({
        reviewQueue: 0,
        liveClasses: 0,
        discussions: 0,
        teacherVerification: 0,
        notifications: 0,
      });
    }

    const data = parseGemgamiBadges(res.data ?? {});
    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error('Gemgami Badges proxy error:', error);
    return NextResponse.json({
      reviewQueue: 0,
      liveClasses: 0,
      discussions: 0,
      teacherVerification: 0,
      notifications: 0,
    });
  }
}
